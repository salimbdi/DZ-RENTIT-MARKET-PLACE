"use client"

import { useState } from "react"
import ProfileCard from "../components/ProfileCard"
import ProfileAboutV from "../components/ProfileAboutV"
import BioV from "../components/BioV"
import ProfileContactsCard from "../components/ProfileContactsCard"
import ProfileItems from "../components/ProfileItems"
import { ChevronRight } from "lucide-react"

interface ProfileVisitorProps {
  onAddItem?: () => void
}

function ProfileVisitor({ onAddItem }: ProfileVisitorProps) {
  const [showSidebar, setShowSidebar] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 md:px-8 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium transition-colors"
        >
          {showSidebar ? "Hide Discovery" : "Show Discovery"}
          <ChevronRight size={20} />
        </button>
      </div>

      {/* MAIN LAYOUT GRID */}
      <div className={`p-4 md:p-8 flex flex-col ${showSidebar ? "lg:flex-row" : "flex-row"} gap-8 max-w-7xl mx-auto`}>
        {/* === LEFT SECTION: PROFILE ABOUT & CONTACTS (Fixed Width Column) === */}
        {showSidebar && (
          <div className="lg:w-1/3 w-full space-y-8">
            <ProfileAboutV />
            <ProfileContactsCard />
          </div>
        )}

        {/* === RIGHT SECTION: PROFILE CARD, BIO, ITEMS (Flexible Column) === */}
        <div className={`${showSidebar ? "lg:w-2/3" : "w-full"} flex flex-col space-y-8`}>
          {/* A. UPPER RIGHT SECTION: PROFILE CARD */}
          <div className="w-full">
            <ProfileCard />
          </div>

          {/* B. MIDDLE RIGHT SECTION: BIO */}
          <div className="w-full">
            <BioV />
          </div>

          {/* C. LOWER RIGHT SECTION: BROWSE MY RENTALS */}
          <div className="w-full">
            <ProfileItems onAddItem={onAddItem} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileVisitor
