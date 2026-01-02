"use client"

import type { MouseEvent } from "react"
import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Search, User, Settings, LogOut, MessageSquare, Bell } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"

// Ensure this path matches your project structure
import type { PageName } from "../types" 

interface HeaderProps {
  onNavigate?: (page: PageName) => void 
  onProfileClick?: () => void
  variant?: "transparent" | "solid"
}

export default function Header({ 
  onNavigate, 
  onProfileClick,
  variant = "transparent"
}: HeaderProps) {
  // Use auth context for real auth state
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  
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

  // Optimized to use the Router instead of old onNavigate prop
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, page: string) => {
    e.preventDefault()
    navigate(`/${page.replace("home", "")}`)
  }

  const handleLogout = () => {
    setProfileDropdownOpen(false);
    logout();
  }

  // LOGGED IN VIEW
  if (isAuthenticated) {
    return (
      <header className="sticky top-0 z-[100] w-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
        <div className="mx-auto flex max-w-[1400px] items-center gap-5 px-5 py-2.5">
          <div className="shrink-0 cursor-pointer" onClick={() => navigate("/")}>
            <img src="/logo o.svg" alt="Dz-RentIT Logo" className="h-[60px] w-[60px] object-contain" />
          </div>

          <div className="relative hidden md:block flex-1 max-w-[600px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#803182]" size={16} />
            <input
              type="text"
              placeholder="Search for items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && searchQuery && navigate(`/marketplace?search=${encodeURIComponent(searchQuery)}`)}
              className="w-full rounded-md border border-[#e0e0e0] bg-[#f9f9f9] py-2.5 pl-10 pr-3.5 text-sm outline-none focus:border-[#803182] focus:bg-white"
            />
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            <button onClick={() => navigate("/marketplace")} className="text-sm font-medium text-[#555] hover:text-[#803182] transition-colors">
              Marketplace
            </button>
            <button onClick={() => navigate("/dashboard")} className="text-sm font-medium text-[#555] hover:text-[#803182] transition-colors">
              Dashboard
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate("/chat")} 
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              title="Messages"
            >
              <MessageSquare size={20} className="text-[#555]" />
            </button>
            <button 
              onClick={() => navigate("/dashboard/notifications")} 
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              title="Notifications"
            >
              <Bell size={20} className="text-[#555]" />
            </button>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button 
              className="flex items-center gap-3 p-1 bg-transparent cursor-pointer border-none" 
              onClick={() => {
                setProfileDropdownOpen(!profileDropdownOpen)
                if (onProfileClick) onProfileClick()
              }}
            >
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-[#333]">{user?.firstName || user?.email?.split('@')[0] || 'User'}</span>
                <span className="text-[12px] text-[#888]">{user?.role || 'Member'}</span>
              </div>
              <div className="h-[42px] w-[42px] overflow-hidden rounded-full border-2 border-[#f5a623]">
                <img src={user?.profileImage || "/placeholder-user.jpg"} alt="Profile" className="h-full w-full object-cover" />
              </div>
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
                  <span>Dashboard</span>
                </button>
                <button
                  className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-[#333] transition-colors hover:bg-[#f5f5f5]"
                  onClick={() => {
                    setProfileDropdownOpen(false)
                    navigate("/dashboard/listings")
                  }}
                >
                  <Settings size={16} />
                  <span>My Listings</span>
                </button>
                <div className="my-1 h-px bg-[#eee]" />
                <button
                  className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm text-red-600 transition-colors hover:bg-[#f5f5f5]"
                  onClick={() => {
                    setProfileDropdownOpen(false)
                    handleLogout()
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

  // LOGGED OUT VIEW (Transparent/Solid)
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
              {page === "how-it-works" ? "How Dz_RentIT works" : page.charAt(0).toUpperCase() + page.slice(1).replace("-", " ")}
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
          
          <button 
            className="hidden sm:block whitespace-nowrap rounded-[20px] border-[1.5px] border-white/70 bg-transparent px-4 py-2 md:px-[18px] md:py-2.5 text-xs md:text-sm font-medium text-white transition-all hover:border-white hover:bg-white/15 [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]"
            onClick={() => navigate("/login")}
          >
            Log in or register
          </button>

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