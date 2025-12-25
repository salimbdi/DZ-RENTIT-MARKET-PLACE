"use client"

import type React from "react"
import { useState } from "react"
import { User, MapPin, Mail, Phone, Lock, Camera } from "lucide-react"

export default function DashboardSettings() {
  const [formData, setFormData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    bio: "I love renting and lending items to help our community share resources.",
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Profile updated:", formData)
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Password updated")
  }

  return (
    <div className="max-w-[900px] w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Settings
        </h1>
        <p className="text-gray-500">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Profile Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Profile Information
            </h2>
          </div>

          {/* Avatar */}
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center mb-8 pb-6 border-b border-gray-200">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shrink-0">
              <span className="text-3xl font-bold text-white">JD</span>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                className="flex items-center gap-2 px-5 py-2 rounded-md border border-gray-200 bg-gray-50 text-sm font-medium text-gray-900 hover:bg-gray-100 transition"
              >
                <Camera size={16} />
                Change Photo
              </button>
              <p className="text-xs text-gray-400">
                JPG, PNG or GIF. Max size 2MB
              </p>
            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* First Name */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <User size={16} />
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <User size={16} />
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Mail size={16} />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Phone size={16} />
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
                />
              </div>
            </div>

            {/* Location */}
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                <MapPin size={16} />
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
              />
            </div>

            {/* Bio */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-900">
                Bio
              </label>
              <textarea
                name="bio"
                rows={4}
                value={formData.bio}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm resize-y focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>

        {/* Password Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Change Password
            </h2>
          </div>

          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-6">
            {(["currentPassword", "newPassword", "confirmPassword"] as const).map(
              (field, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <Lock size={16} />
                    {field === "currentPassword"
                      ? "Current Password"
                      : field === "newPassword"
                      ? "New Password"
                      : "Confirm New Password"}
                  </label>
                  <input
                    type="password"
                    name={field}
                    value={passwordData[field]}
                    onChange={handlePasswordChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10"
                  />
                </div>
              )
            )}

            <div className="flex justify-end pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
