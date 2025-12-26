"use client"

import { useState } from "react"
import DashboardLayout from "../Components/dashboard/DashboardLayout"
import DashboardOverview from "../Components/dashboard/DashboardOverview"
import DashboardMyItems from "../Components/dashboard/DashboardMyItems"
import DashboardAddItem from "../Components/dashboard/DashboardAddItem"
import DashboardMyRentals from "../Components/dashboard/DashboardMyRentals"
import DashboardNotifications from "../Components/dashboard/DashboardNotifications"
import DashboardSettings from "../Components/dashboard/DashboardSettings"
import type { PageName } from "../types"
import { useAuth } from "../contexts/AuthContext"
import { Navigate , useNavigate  } from "react-router-dom"

interface DashboardPageProps {
  onNavigate: (page: PageName) => void
  initialSection?: string
}

export default function DashboardPage({ onNavigate, initialSection = "overview" }: DashboardPageProps) {
  const [activeSection, setActiveSection] = useState<string>(initialSection)

  const handleSectionChange = (section: string) => {
    setActiveSection(section)
  }

  const handleLogout = () => {
    onNavigate("home")
  }

  const handleAddItem = () => {
    setActiveSection("add-item")
  }

  const handleEditItem = (itemId: number) => {
    console.log("[v0] Navigating to edit item:", itemId)
    setActiveSection("add-item")
  }

  const navigate = useNavigate();

const handleNavigateProfile = () => {
  navigate("/profileowner"); // <-- navigate to ProfileOwner route
};


  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <DashboardOverview />
      case "my-items":
        return <DashboardMyItems onAddItem={handleAddItem} onEditItem={handleEditItem} />
      case "add-item":
        return <DashboardAddItem onSuccess={() => setActiveSection("my-items")} />
      case "my-rentals":
        return <DashboardMyRentals />
      case "notifications":
        return <DashboardNotifications />
      case "settings":
        return <DashboardSettings />
      default:
        return <DashboardOverview />
    }
  }

  return (
    <DashboardLayout
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
      onLogout={handleLogout}
      onNavigateHome={() => onNavigate("home")}
      onNavigateProfile={handleNavigateProfile}
    >
      {renderContent()}
    </DashboardLayout>
  )
}
