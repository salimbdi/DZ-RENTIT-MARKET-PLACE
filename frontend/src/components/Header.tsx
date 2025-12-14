"use client"

import type { MouseEvent } from "react"
import { useState, useRef, useEffect } from "react"
import { Search, User, Settings, LogOut } from "lucide-react"
import styles from "../styles/header.module.css"

interface HeaderProps {
  onNavigate: (page: string) => void
  variant?: "transparent" | "solid"
  isLoggedIn?: boolean
}

export default function Header({ onNavigate, variant = "transparent", isLoggedIn = false }: HeaderProps) {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: globalThis.MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault()
    onNavigate(page)
  }

  if (isLoggedIn) {
    return (
      <header className={styles.headerLoggedIn}>
        <div className={styles.headerLoggedInContent}>
          <div className={styles.logoContainer} onClick={() => onNavigate("home")}>
            <img src="/logo o.svg" alt="Dz-RentIT Logo" className={styles.logoSvgSmall} />
          </div>

          <div className={styles.searchContainerLoggedIn}>
            <Search className={styles.searchIconLoggedIn} size={16} />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInputLoggedIn}
            />
          </div>

          <div className={styles.profileDropdown} ref={dropdownRef}>
            <button className={styles.profileButton} onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}>
              <div className={styles.userInfoSection}>
                <span className={styles.userNameText}>Charles Deo</span>
                <span className={styles.logoutHint}>Log out</span>
              </div>
              <div className={styles.avatarCircle}>
                <img src="/placeholder-user.jpg" alt="Profile" className={styles.avatarImg} />
              </div>
            </button>

            {profileDropdownOpen && (
              <div className={styles.dropdownMenu}>
                <button
                  className={styles.dropdownItem}
                  onClick={() => {
                    setProfileDropdownOpen(false)
                    onNavigate("profile")
                  }}
                >
                  <User size={16} />
                  <span>Profile</span>
                </button>
                <button
                  className={styles.dropdownItem}
                  onClick={() => {
                    setProfileDropdownOpen(false)
                    onNavigate("dashboard")
                  }}
                >
                  <Settings size={16} />
                  <span>Settings</span>
                </button>
                <div className={styles.dropdownDivider} />
                <button
                  className={styles.dropdownItem}
                  onClick={() => {
                    setProfileDropdownOpen(false)
                    onNavigate("home")
                  }}
                >
                  <LogOut size={16} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
    )
  }

  const headerClass = variant === "solid" ? `${styles.header} ${styles.headerSolid}` : styles.header

  return (
    <header className={headerClass}>
      {/* Top row: Navigation links */}
      <div className={styles.topRow}>
        <nav className={styles.navLinks}>
          {/* Language selector */}
          <button className={styles.langButton}>
            <img src="https://flagcdn.com/w20/gb.png" alt="EN" className={styles.flagIcon} />
            <span>GB</span>
          </button>

          <a href="#" onClick={(e) => handleNavClick(e, "how-it-works")} className={styles.navLink}>
            How Dz_RentIT works
          </a>
          <a href="#" onClick={(e) => handleNavClick(e, "guarantee")} className={styles.navLink}>
            Guarantee
          </a>
          <a href="#" onClick={(e) => handleNavClick(e, "faq")} className={styles.navLink}>
            FAQ's
          </a>
          <a href="#" onClick={(e) => handleNavClick(e, "contact")} className={styles.navLink}>
            Contact
          </a>
          <a href="#" onClick={(e) => handleNavClick(e, "marketplace")} className={styles.navLink}>
            Marketplace
          </a>
          <a href="#" onClick={(e) => handleNavClick(e, "dashboard")} className={styles.navLink}>
            Dashboard
          </a>
        </nav>
      </div>

      {/* Bottom row: Logo on left, buttons on right */}
      <div className={styles.bottomRow}>
        <div className={styles.logoContainer} onClick={() => onNavigate("home")}>
          <img src="/logo o.svg" alt="Dz-RentIT Logo" className={styles.logoSvg} />
        </div>

        <div className={styles.buttonContainer}>
          <button className={styles.btnCreate} onClick={() => onNavigate("dashboard-add-item")}>
            Create listing
          </button>
          <button className={styles.btnAuth} onClick={() => onNavigate("login")}>
            Log in or register
          </button>

          {/* Menu dots icon */}
          <button className={styles.menuButton}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
