"use client"

import type React from "react"
import type { FC } from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { User, Cake, MapPin, Mail, Phone, ShoppingCart, MessageSquare } from "lucide-react"
import { useAuth } from "../contexts/AuthContext"

interface DetailRowProps {
  icon: React.ComponentType<{ className?: string }>
  label?: string
  value: string
}

const DetailRow: FC<DetailRowProps> = ({ icon: Icon, label, value }) => (
  <motion.div
    className="flex items-start py-3 border-b border-gray-100 last:border-b-0"
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-purple-700 mt-0.5">
      <Icon className="w-5 h-5" />
    </div>
    <div className="ml-4 flex flex-col">
      <span className="text-gray-900 text-base font-medium">{value}</span>
      {label && <span className="text-gray-500 text-xs uppercase tracking-wider">{label}</span>}
    </div>
  </motion.div>
)

interface ProfileAboutProps {
  isOwner?: boolean
  data?: {
    gender?: string
    birthDate?: string
    address?: string
    email?: string
    phone?: string
  }
}

const ProfileAbout: FC<ProfileAboutProps> = ({ isOwner = false, data }) => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    gender: data?.gender || user?.gender || "Male",
    birthDate: data?.birthDate || user?.birthDate || "June 26, 1980",
    address: data?.address || user?.address || "2239 Hog Camp Schaumburg",
    email: data?.email || user?.email || "charles5182@ummoh.com",
    phone: data?.phone || user?.phone || "33757005467",
  })

  const profileDetails = [
    { icon: User, value: formData.gender },
    { icon: Cake, value: `Born ${formData.birthDate}` },
    { icon: MapPin, value: formData.address },
    { icon: Mail, value: formData.email },
    { icon: Phone, value: formData.phone },
  ]

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSaveChanges = () => {
    // TODO: Call API to update profile
    console.log("Saving profile changes:", formData)
    setIsEditing(false)
  }

  return (
    <div className="relative w-full max-w-sm mx-auto my-8">
      <motion.div
        className="bg-white p-6 rounded-3xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-purple-800">About</h3>
          {isOwner && (
            <motion.button
              className="border border-purple-800 text-purple-800 font-medium py-2 px-4 rounded-full text-sm transition-colors hover:bg-purple-50"
              onClick={() => setIsEditing(!isEditing)}
              whileHover={{ backgroundColor: "#EDE7F6" }}
              whileTap={{ scale: 0.98 }}
            >
              {isEditing ? "Cancel" : "Edit Profile"}
            </motion.button>
          )}
        </div>

        {!isEditing ? (
          <div className="space-y-1">
            {profileDetails.map((detail, index) => (
              <DetailRow key={index} icon={detail.icon} value={detail.value} />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Gender</label>
              <input
                type="text"
                value={formData.gender}
                onChange={(e) => handleInputChange("gender", e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Birth Date</label>
              <input
                type="text"
                value={formData.birthDate}
                onChange={(e) => handleInputChange("birthDate", e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1 block">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
              />
            </div>
            <button
              onClick={handleSaveChanges}
              className="w-full bg-purple-800 text-white font-semibold py-2 rounded-lg hover:bg-purple-900 transition-colors"
            >
              Save Changes
            </button>
          </div>
        )}
      </motion.div>

      {isOwner && (
        <div className="flex justify-center space-x-4 mt-6">
          <motion.button
            className="flex items-center justify-center gap-2 bg-white border border-purple-800 text-purple-800 font-semibold py-3 px-6 rounded-full shadow-lg transition-colors hover:bg-purple-50"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Basket <ShoppingCart className="w-5 h-5" />
          </motion.button>

          <motion.button
            className="flex items-center justify-center gap-2 bg-purple-800 text-white font-semibold py-3 px-6 rounded-full shadow-lg transition-colors hover:bg-purple-900"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Message <MessageSquare className="w-5 h-5" />
          </motion.button>
        </div>
      )}
    </div>
  )
}

export default ProfileAbout
