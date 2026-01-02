"use client";

import type { ReactNode } from "react";
import {
  Home,
  Package,
  PlusCircle,
  ShoppingBag,
  MessageCircle,
  Bell,
  Settings,
  LogOut,
  User,
  LayoutDashboard,
  Menu,
  X
} from "lucide-react";

import { useState, useRef, useEffect } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
  onNavigateHome: () => void;
  onNavigateProfile?: () => void;
}

const sidebarItems = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "my-items", label: "My Items", icon: Package },
  { id: "add-item", label: "Add Item", icon: PlusCircle },
  { id: "my-rentals", label: "My Rentals", icon: ShoppingBag },
  { id: "rental-requests", label: "Rental Requests", icon: ShoppingBag },
  { id: "messages", label: "Messages", icon: MessageCircle },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout({
  children,
  activeSection,
  onSectionChange,
  onLogout,
  onNavigateHome,
  onNavigateProfile,
}: DashboardLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSectionClick = (sectionId: string) => {
    onSectionChange(sectionId);
    setMobileMenuOpen(false);
  };

  const handleProfileClick = () => {
    setProfileDropdownOpen(false);
    if (onNavigateProfile) {
      onNavigateProfile();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navigation Bar */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-2 max-w-full">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={onNavigateHome}
          >
            <img
              src="/logo o.svg"
              alt="Dz-RentIT"
              className="w-15 h-15 object-contain"
            />
          </div>

          <div className="flex items-center gap-5 ml-auto">
            {/* Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                className="flex items-center gap-3 p-1 bg-transparent border-none cursor-pointer hover:opacity-90"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
              >
                <div className="flex flex-col items-end">
                  <span className="text-gray-800 font-semibold text-sm select-none">
                    Charles Deo
                  </span>
                  <span className="text-gray-500 text-xs select-none">
                    Log out
                  </span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-yellow-400 overflow-hidden">
                  <img
                    src="/placeholder-user.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>

              {profileDropdownOpen && (
                <div className="absolute top-full right-0 mt-2 w-44 bg-white rounded-lg shadow-lg z-50 py-1">
                  <button
                    className="flex items-center gap-2 w-full px-4 py-3 text-gray-800 text-sm hover:bg-gray-100"
                    onClick={handleProfileClick}
                  >
                    <User size={18} />
                    <span>Profile</span>
                  </button>
                  <button
                    className="flex items-center gap-2 w-full px-4 py-3 text-gray-800 text-sm hover:bg-gray-100"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      onSectionChange("settings");
                    }}
                  >
                    <Settings size={18} />
                    <span>Settings</span>
                  </button>
                  <div className="border-t border-gray-200 my-1" />
                  <button
                    className="flex items-center gap-2 w-full px-4 py-3 text-gray-800 text-sm hover:bg-gray-100"
                    onClick={() => {
                      setProfileDropdownOpen(false);
                      onLogout();
                    }}
                  >
                    <LogOut size={18} />
                    <span>Log out</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="hidden md:block bg-transparent border-none text-gray-800 cursor-pointer p-2 ml-4"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 max-w-full mx-auto w-full">
        {/* Sidebar */}
        <aside
          className={`bg-white border-r border-gray-300 pt-6 pb-6 sticky top-[82px] h-[calc(100vh-82px)] overflow-y-auto transition-transform transform md:translate-x-0 fixed md:static z-40 md:z-auto w-64 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
        >
          <nav className="flex flex-col gap-1 px-4">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-sm font-medium cursor-pointer text-left transition-all
                  ${
                    active
                      ? "bg-purple-800 text-white hover:bg-purple-900"
                      : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                  onClick={() => handleSectionClick(item.id)}
                  type="button"
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="border-t border-gray-300 my-4" />

            <button
              className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-sm font-medium cursor-pointer text-left text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              onClick={onLogout}
              type="button"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto md:p-8">{children}</main>
      </div>

      {/* Mobile menu button for small screens */}
      <button
        className="md:hidden fixed bottom-6 right-6 bg-purple-700 text-white rounded-full p-3 shadow-lg"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>
  );
}
