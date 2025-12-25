"use client"

import { useState } from "react"
import DashboardLayout from "../components/dashboard/DashboardLayout"
import DashboardOverview from "../components/dashboard/DashboardOverview"
import DashboardMyItems from "../components/dashboard/DashboardMyItems"
import DashboardAddItem from "../components/dashboard/DashboardAddItem"
import DashboardMyRentals from "../components/dashboard/DashboardMyRentals"
import DashboardNotifications from "../components/dashboard/DashboardNotifications"
import DashboardSettings from "../components/dashboard/DashboardSettings"
import type { PageName } from "../types"
import { useAuth } from "../contexts/AuthContext"
import { Navigate } from "react-router-dom"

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

  const handleNavigateProfile = () => {
    onNavigate("profile")
  }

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
