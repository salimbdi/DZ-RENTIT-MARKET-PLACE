"use client"
import { useLocation, useNavigate } from "react-router-dom"
import DashboardLayout from "../components/dashboard/DashboardLayout"
import DashboardOverview from "../components/dashboard/DashboardOverview"
import DashboardMyItems from "../components/dashboard/DashboardMyItems"
import DashboardAddItem from "../components/dashboard/DashboardAddItem"
import DashboardMyRentals from "../components/dashboard/DashboardMyRentals"
import DashboardNotifications from "../components/dashboard/DashboardNotifications"
import DashboardSettings from "../components/dashboard/DashboardSettings"
import ProfileOwner from "../pages/ProfileOwner"
import type { PageName } from "../types"
import { useAuth } from "../contexts/AuthContext"

interface DashboardPageProps {
  onNavigate: (page: PageName) => void
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()

  // Extract the current section from the URL path
  const pathSegments = location.pathname.split("/").filter(Boolean)
  const currentSection = pathSegments[1] || "overview"

  const handleSectionChange = (section: string) => {
    navigate(`/dashboard/${section}`)
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const handleAddItem = () => {
    handleSectionChange("add-item")
  }

  const handleEditItem = (itemId: number) => {
    console.log(" Navigating to edit item:", itemId)
    handleSectionChange("add-item")
  }

  const renderContent = () => {
    switch (currentSection) {
      case "overview":
        return <DashboardOverview onNavigate={handleSectionChange} />
      case "my-items":
        return <DashboardMyItems onAddItem={handleAddItem} onEditItem={handleEditItem} />
      case "add-item":
      case "add-listing":
        return <DashboardAddItem onSuccess={() => handleSectionChange("my-items")} />
      case "my-rentals":
        return <DashboardMyRentals />
      case "notifications":
        return <DashboardNotifications />
      case "settings":
        return <DashboardSettings />
      case "profile":
        return <ProfileOwner />
      default:
        return <DashboardOverview onNavigate={handleSectionChange} />
    }
  }

  return (
    <DashboardLayout
      activeSection={currentSection}
      onSectionChange={handleSectionChange}
      onLogout={handleLogout}
      onNavigateHome={() => {
        navigate("/")
      }}
    >
      {renderContent()}
    </DashboardLayout>
  )
}
