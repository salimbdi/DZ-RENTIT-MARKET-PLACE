"use client"

import type { MouseEvent } from "react"
import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { User, Settings, LogOut } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"

// Ensure this path matches your project structure
import type { PageName } from "../types"

interface HeaderProps {
  onNavigate?: (page: PageName) => void
  onProfileClick?: () => void
  variant?: "transparent" | "solid"
}

export default function Header({ onNavigate, onProfileClick, variant = "transparent" }: HeaderProps) {
  // 1. Hook MUST be here at the top level
  const navigate = useNavigate()
  const { isAuthenticated, user, logout } = useAuth()

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false)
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

  // Optimized to use the Router instead of old onNavigate prop
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault()
    navigate(`/${page.replace("home", "")}`)
  }

  // PURPLE HEADER - Applied to all views (Logged In or Out)
  const isSolid = variant === "solid"
  const headerBase = isSolid
    ? "relative bg-gradient-to-br from-[#803182] to-[#5a2360] shadow-[0_2px_10px_rgba(0,0,0,0.1)]"
    : "absolute top-0 left-0 right-0 bg-transparent"

  return (
    <header className={`${headerBase} z-[100] w-full flex flex-col gap-2 px-5 py-3 md:px-10`}>
      <div className="mx-auto flex w-full max-w-[1400px] justify-end">
        <nav className="flex items-center gap-4 md:gap-8">
          <button className="flex items-center gap-1.5 bg-transparent px-2.5 py-1.5 text-[13px] font-medium text-white transition-opacity hover:opacity-80 [text-shadow:0_1px_2px_rgba(0,0,0,0.3)]">
            <img src="https://flagcdn.com/w20/gb.png" alt="EN" className="h-[14px] w-5 rounded-sm object-cover" />
            <span>GB</span>
          </button>

          {["how-it-works", "guarantee", "faq", "contact", "marketplace"].map((page) => (
            <a
              key={page}
              href="#"
              onClick={(e) => handleNavClick(e, page)}
              className="hidden sm:block whitespace-nowrap text-sm font-medium text-white transition-opacity hover:opacity-80 [text-shadow:0_1px_2px_rgba(0,0,0,0.3)]"
            >
              {page === "how-it-works"
                ? "How Dz_RentIT works"
                : page.charAt(0).toUpperCase() + page.slice(1).replace("-", " ")}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between">
        <div className="flex shrink-0 cursor-pointer items-center" onClick={() => navigate("/")}>
          <img
            src="/logo o.svg"
            alt="Dz-RentIT Logo"
            className="h-[60px] w-[60px] md:h-20 md:w-20 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
          />
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <button
            className="whitespace-nowrap rounded-[20px] bg-gradient-to-br from-[#f5a623] to-[#ee8c1d] px-4 py-2 md:px-5 md:py-2.5 text-xs md:text-sm font-bold text-white shadow-[0_4px_12px_rgba(238,140,29,0.35)] transition-all hover:-translate-y-px hover:shadow-[0_6px_16px_rgba(238,140,29,0.5)]"
            onClick={() => navigate("/dashboard/add-listing")}
          >
            Create listing
          </button>

          {isAuthenticated ? (
            <div className="relative" ref={dropdownRef}>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/50 bg-white/15 text-white transition-all hover:bg-white/25 hover:border-white"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              >
                {user?.profilePic ? (
                  <img
                    src={user.profilePic || "/placeholder.svg"}
                    alt="Profile"
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <User size={20} />
                )}
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 top-full z-[100] mt-2 min-w-[180px] overflow-hidden rounded-lg bg-white shadow-[0_4px_20px_rgba(0,0,0,0.15)]">
                  <button
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-[#333] transition-colors hover:bg-[#f5f5f5]"
                    onClick={() => {
                      setProfileDropdownOpen(false)
                      navigate("/dashboard/profile")
                    }}
                  >
                    <User size={16} />
                    <span>Profile</span>
                  </button>
                  <button
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-[#333] transition-colors hover:bg-[#f5f5f5]"
                    onClick={() => {
                      setProfileDropdownOpen(false)
                      navigate("/dashboard")
                    }}
                  >
                    <Settings size={16} />
                    <span>Settings</span>
                  </button>
                  <div className="my-1 h-px bg-[#eee]" />
                  <button
                    className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-[#333] transition-colors hover:bg-[#f5f5f5]"
                    onClick={() => {
                      setProfileDropdownOpen(false)
                      logout()
                    }}
                  >
                    <LogOut size={16} />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="hidden sm:block whitespace-nowrap rounded-[20px] border-[1.5px] border-white/70 bg-transparent px-4 py-2 md:px-[18px] md:py-2.5 text-xs md:text-sm font-medium text-white transition-all hover:border-white hover:bg-white/15 [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]"
              onClick={() => navigate("/login")}
            >
              Log in or register
            </button>
          )}

          <button className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white transition-all hover:bg-white/25">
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
