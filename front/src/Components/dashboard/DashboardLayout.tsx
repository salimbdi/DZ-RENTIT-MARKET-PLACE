"use client"

import type { ReactNode } from "react"
import { LayoutDashboard, Package, PlusCircle, ShoppingBag, Bell, Settings, LogOut, Menu, X, User } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import styles from "../../styles/dashboard-layout.module.css"

interface DashboardLayoutProps {
  children: ReactNode
  activeSection: string
  onSectionChange: (section: string) => void
  onLogout: () => void
  onNavigateHome: () => void
  onNavigateProfile?: () => void
}

const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "my-items", label: "My Items", icon: Package },
  { id: "add-item", label: "Add Item", icon: PlusCircle },
  { id: "my-rentals", label: "My Rentals", icon: ShoppingBag },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
]

export default function DashboardLayout({
  children,
  activeSection,
  onSectionChange,
  onLogout,
  onNavigateHome,
  onNavigateProfile,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId)
    setMobileMenuOpen(false)
  }

  const handleProfileClick = () => {
    setProfileDropdownOpen(false)
    if (onNavigateProfile) {
      onNavigateProfile()
    }
  }

  return (
    <div className={styles.dashboardContainer}>
      {/* Top Navigation Bar */}
      <header className={styles.topNav}>
        <div className={styles.topNavContent}>
          <div className={styles.logoSection} onClick={onNavigateHome}>
            <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logo} />
          </div>

          <div className={styles.topNavRight}>
            <div className={styles.profileDropdown} ref={dropdownRef}>
              <button className={styles.profileButton} onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}>
                <div className={styles.userInfo}>
                  <span className={styles.userName}>Charles Deo</span>
                  <span className={styles.logoutHint}>Log out</span>
                </div>
                <div className={styles.avatar}>
                  <img src="/placeholder-user.jpg" alt="Profile" className={styles.avatarImg} />
                </div>
              </button>

              {profileDropdownOpen && (
                <div className={styles.dropdownMenu}>
                  <button className={styles.dropdownItem} onClick={handleProfileClick}>
                    <User size={18} />
                    <span>Profile</span>
                  </button>
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      setProfileDropdownOpen(false)
                      onSectionChange("settings")
                    }}
                  >
                    <Settings size={18} />
                    <span>Settings</span>
                  </button>
                  <div className={styles.dropdownDivider} />
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      setProfileDropdownOpen(false)
                      onLogout()
                    }}
                  >
                    <LogOut size={18} />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          <button className={styles.mobileMenuButton} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className={styles.mainContainer}>
        {/* Sidebar */}
        <aside className={`${styles.sidebar} ${mobileMenuOpen ? styles.sidebarOpen : ""}`}>
          <nav className={styles.sidebarNav}>
            {sidebarItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  className={`${styles.sidebarItem} ${activeSection === item.id ? styles.sidebarItemActive : ""}`}
                  onClick={() => handleSectionClick(item.id)}
                >
                  <Icon className={styles.sidebarIcon} size={20} />
                  <span>{item.label}</span>
                </button>
              )
            })}

            <div className={styles.sidebarDivider} />

            <button className={styles.sidebarItem} onClick={onLogout}>
              <LogOut className={styles.sidebarIcon} size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>{children}</main>
      </div>
    </div>
  )
}
