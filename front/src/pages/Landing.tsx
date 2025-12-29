"use client"

import { useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { useState } from "react"
import { MapPin, Calendar, Search, Menu } from "lucide-react"

const Landing = () => {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const categories = [
    { name: "Photography", icon: "📷" },
    { name: "Vehicles", icon: "🚗" },
    { name: "Camping", icon: "⛺" },
    { name: "Sports", icon: "⚽" },
    { name: "Electronics", icon: "💻" },
    { name: "Tools", icon: "🔧" },
  ]

  const testimonials = [
    {
      id: 1,
      quote: "I saved hundreds by renting tools instead of buying. Amazing platform!",
      author: "Sarah Ahmed",
      role: "Photography Enthusiast",
      initial: "SA",
    },
    {
      id: 2,
      quote: "Renting out my camping gear generates extra income every month.",
      author: "Omar Malik",
      role: "Adventure Lover",
      initial: "OM",
    },
    {
      id: 3,
      quote: "The verification process is thorough. I feel safe with every transaction.",
      author: "Leila Boudjema",
      role: "Equipment Owner",
      initial: "LB",
    },
  ]

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Hero Section - Matches design image exactly */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/src/assets/coverpic.png')",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Header - Improved styling and spacing to match design image */}
        <div className="absolute top-0 left-0 right-0 z-20 w-full">
          <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-7xl mx-auto w-full">
            {/* Logo */}
            <div className="flex shrink-0 cursor-pointer items-center gap-2" onClick={() => navigate("/")}>
              <img src="/logo o.svg" alt="Dz-RentIT Logo" className="h-10 md:h-14 w-auto object-contain" />
              <span className="hidden sm:inline text-white text-sm font-semibold">Dz-RentIT</span>
            </div>

            {/* Language Selector + Navigation */}
            <div className="flex items-center gap-8 flex-1 justify-center">
              {/* Language Selector */}
              <button className="flex items-center gap-1 text-white hover:text-amber-300 transition-colors text-sm font-medium">
                <span>🇬🇧</span>
                <span>GB</span>
              </button>

              {/* Center Navigation */}
              <nav className="hidden lg:flex items-center gap-6">
                {[
                  { label: "How Dz_RentIT works", path: "/how-it-works" },
                  { label: "Guarantee", path: "/guarantee" },
                  { label: "FAQ's", path: "/faq" },
                  { label: "Contact", path: "/contact" },
                  { label: "Marketplace", path: "/marketplace" },
                  { label: "Dashboard", path: "/dashboard" },
                ].map(({ label, path }) => (
                  <button
                    key={label}
                    onClick={() => navigate(path)}
                    className="text-white text-sm font-medium whitespace-nowrap hover:text-amber-300 transition-colors duration-200"
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3 shrink-0">
              {isAuthenticated ? (
                <button
                  onClick={() => navigate("/dashboard/profile")}
                  className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-white hover:border-amber-300 transition-colors"
                >
                  <span className="text-white text-sm font-bold">👤</span>
                </button>
              ) : (
                <>
                  <button
                    className="hidden sm:block whitespace-nowrap rounded-full bg-amber-400 px-7 py-2.5 text-sm font-bold text-slate-900 
                              shadow-md transition-all duration-300 hover:shadow-lg hover:bg-amber-300"
                    onClick={() => navigate("/dashboard/add-listing")}
                  >
                    Create listing
                  </button>

                  <button
                    className="hidden sm:block whitespace-nowrap rounded-full border-2 border-white px-7 py-2.5 text-sm font-medium text-white
                              hover:bg-white/10 transition-all duration-300"
                    onClick={() => navigate("/login")}
                  >
                    Log in or register
                  </button>
                </>
              )}

              {/* Mobile Menu Icon */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 text-white hover:text-amber-300 transition-colors"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Content - Centered */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center space-y-8 pt-20">
          {/* Logged in indicator */}
          {isAuthenticated && (
            <div className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium mx-auto">
              ✓ You're logged in
            </div>
          )}

          {/* Main Headline */}
          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}
          >
            Borrow instead of buying
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/95 max-w-2xl mx-auto"
            style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.3)" }}
          >
            The trusted platform to borrow the things you need and make money from the things you own.
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-full p-2 flex items-center gap-2 shadow-xl max-w-2xl mx-auto">
            <Search className="text-slate-400 ml-4" size={20} />
            <input
              type="text"
              placeholder="Search for what you want to rent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 outline-none text-slate-700 placeholder-slate-400 text-sm md:text-base"
            />
            <button
              onClick={() => navigate(`/marketplace?search=${searchQuery}`)}
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition-colors flex-shrink-0"
            >
              Search
            </button>
          </div>

          {/* Location and Date Selectors */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto text-white">
            <div className="flex items-center gap-2">
              <MapPin size={20} />
              <span className="text-sm md:text-base">Set location</span>
              <button className="text-green-300 hover:text-green-200 text-xs md:text-sm font-medium">(change)</button>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span className="text-sm md:text-base">Select Date</span>
              <button className="text-green-300 hover:text-green-200 text-xs md:text-sm font-medium">(change)</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing
