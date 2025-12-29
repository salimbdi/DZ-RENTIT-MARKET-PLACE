"use client"

import { MapPin, Mail, Phone } from "lucide-react"
import type { PageName } from "../types"
import { useAuth } from "../contexts/AuthContext"

interface FooterProps {
  onNavigate: (page: PageName) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  const { isAuthenticated } = useAuth()

  // Always use purple color regardless of authentication state
  return (
    <footer className="bg-[#803182] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="cursor-pointer mb-4" onClick={() => onNavigate("home")}>
              <img src="/logo o.svg" alt="Dz-RentIT" className="h-12 w-auto" />
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              Smart peer-to-peer item sharing and renting for owners and renters across Algeria
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Solutions</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Rent Items
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Share Belongings
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Flexible Booking
                </button>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Platform</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate("dashboard")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("marketplace")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Marketplace
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate("home")}
                  className="text-white/80 text-sm hover:text-white transition-colors duration-200"
                >
                  Item Management
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-semibold mb-4 text-white">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-white mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">Algiers, Algeria</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={16} className="text-white mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">contact@rent-it.dz</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone size={16} className="text-white mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/80">+213 (0) 21 xx xx xx</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 text-sm">© 2025 Dz-RentIT. All rights reserved</p>
          <div className="flex gap-6">
            <button className="text-white/70 text-sm hover:text-white transition-colors duration-200">
              Privacy Policy
            </button>
            <button className="text-white/70 text-sm hover:text-white transition-colors duration-200">
              Terms of Service
            </button>
            <button className="text-white/70 text-sm hover:text-white transition-colors duration-200">Security</button>
          </div>
        </div>
      </div>
    </footer>
  )
}