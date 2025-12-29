"use client"

import type React from "react"
import { useState } from "react"
import { User, MapPin, Mail, Phone, Lock, Camera, Eye, EyeOff, Check, X } from "lucide-react"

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

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  })

  const [avatarPreview, setAvatarPreview] = useState("JD")
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [passwordErrors, setPasswordErrors] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setErrorMessage("")
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
    setPasswordErrors([])
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith("image/")) {
        setErrorMessage("Please upload an image file (JPG, PNG, or GIF)")
        return
      }

      // Validate file size (2MB max)
      if (file.size > 2 * 1024 * 1024) {
        setErrorMessage("File size must be less than 2MB")
        return
      }

      // Create preview
      const reader = new FileReader()
      reader.onload = (event) => {
        setAvatarPreview(event.target?.result as string)
        setSuccessMessage("Photo updated successfully!")
        setTimeout(() => setSuccessMessage(""), 3000)
      }
      reader.readAsDataURL(file)
    }
  }

  const validatePassword = (password: string): string[] => {
    const errors: string[] = []
    if (password.length < 8) errors.push("Password must be at least 8 characters")
    if (!/[A-Z]/.test(password)) errors.push("Must contain at least one uppercase letter")
    if (!/[a-z]/.test(password)) errors.push("Must contain at least one lowercase letter")
    if (!/[0-9]/.test(password)) errors.push("Must contain at least one number")
    return errors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage("")
    setSuccessMessage("")

    try {
      if (!formData.firstName.trim() || !formData.lastName.trim()) {
        throw new Error("First and last name are required")
      }
      if (!formData.email.includes("@")) {
        throw new Error("Invalid email format")
      }

      // TODO: Replace with actual API call
      // const response = await api.updateProfile(formData)
      console.log("Profile updated:", formData)

      setSuccessMessage("Profile updated successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to update profile")
    } finally {
      setLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage("")
    setSuccessMessage("")
    setPasswordErrors([])

    try {
      if (!passwordData.currentPassword) {
        throw new Error("Current password is required")
      }

      if (!passwordData.newPassword) {
        throw new Error("New password is required")
      }

      const errors = validatePassword(passwordData.newPassword)
      if (errors.length > 0) {
        setPasswordErrors(errors)
        throw new Error("Password does not meet requirements")
      }

      if (passwordData.newPassword !== passwordData.confirmPassword) {
        throw new Error("New passwords do not match")
      }

      if (passwordData.currentPassword === passwordData.newPassword) {
        throw new Error("New password must be different from current password")
      }

      // TODO: Replace with actual API call
      // const response = await api.changePassword({
      //   currentPassword: passwordData.currentPassword,
      //   newPassword: passwordData.newPassword
      // })

      console.log("Password updated")
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      })
      setSuccessMessage("Password updated successfully!")
      setTimeout(() => setSuccessMessage(""), 3000)
    } catch (error: any) {
      setErrorMessage(error.message || "Failed to update password")
    } finally {
      setLoading(false)
    }
  }

  const passwordStrength = (() => {
    if (!passwordData.newPassword) return { level: 0, label: "" }
    const errors = validatePassword(passwordData.newPassword)
    const strength = 4 - errors.length
    const labels = ["Weak", "Fair", "Good", "Strong"]
    const colors = ["bg-red-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"]
    return { level: strength, label: labels[strength - 1], color: colors[strength - 1] }
  })()

  return (
    <div className="max-w-[900px] w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-500">Manage your account settings and preferences</p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Profile Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Profile Information</h2>
          </div>

          {/* Success/Error Messages */}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
              <Check size={20} className="text-green-600 shrink-0" />
              <span className="text-sm text-green-700">{successMessage}</span>
            </div>
          )}
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <X size={20} className="text-red-600 shrink-0" />
              <span className="text-sm text-red-700">{errorMessage}</span>
            </div>
          )}

          {/* Avatar */}
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center mb-8 pb-6 border-b border-gray-200">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center shrink-0 text-white font-bold text-2xl overflow-hidden">
              {typeof avatarPreview === "string" && avatarPreview.startsWith("data:") ? (
                <img src={avatarPreview || "/placeholder.svg"} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                avatarPreview
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2 px-5 py-2 rounded-md border border-gray-200 bg-gray-50 text-sm font-medium text-gray-900 hover:bg-gray-100 transition cursor-pointer">
                <Camera size={16} />
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  aria-label="Upload avatar"
                />
              </label>
              <p className="text-xs text-gray-400">JPG, PNG or GIF. Max size 2MB</p>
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
              <label className="text-sm font-semibold text-gray-900">Bio</label>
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
                disabled={loading}
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>

        {/* Password Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8">
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Change Password</h2>
          </div>

          {/* Password Requirements */}
          {passwordData.newPassword && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-900">Password Strength</span>
                  <span
                    className={`text-xs font-semibold ${passwordStrength.label === "Strong" ? "text-green-600" : passwordStrength.label === "Good" ? "text-blue-600" : "text-yellow-600"}`}
                  >
                    {passwordStrength.label}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${passwordStrength.color}`}
                    style={{ width: `${(passwordStrength.level / 4) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { check: passwordData.newPassword.length >= 8, label: "At least 8 characters" },
                  { check: /[A-Z]/.test(passwordData.newPassword), label: "One uppercase letter" },
                  { check: /[a-z]/.test(passwordData.newPassword), label: "One lowercase letter" },
                  { check: /[0-9]/.test(passwordData.newPassword), label: "One number" },
                ].map((req, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs">
                    {req.check ? (
                      <Check size={14} className="text-green-600" />
                    ) : (
                      <X size={14} className="text-gray-300" />
                    )}
                    <span className={req.check ? "text-green-700" : "text-gray-500"}>{req.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-6">
            {(["currentPassword", "newPassword", "confirmPassword"] as const).map((field, index) => (
              <div key={index} className="flex flex-col gap-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <Lock size={16} />
                  {field === "currentPassword"
                    ? "Current Password"
                    : field === "newPassword"
                      ? "New Password"
                      : "Confirm New Password"}
                </label>
                <div className="relative">
                  <input
                    type={
                      field === "currentPassword"
                        ? showPasswords.current
                          ? "text"
                          : "password"
                        : field === "newPassword"
                          ? showPasswords.new
                            ? "text"
                            : "password"
                          : showPasswords.confirm
                            ? "text"
                            : "password"
                    }
                    name={field}
                    value={passwordData[field]}
                    onChange={handlePasswordChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-[#a303a0] focus:ring-2 focus:ring-[#a303a0]/10 pr-10"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowPasswords({
                        ...showPasswords,
                        [field === "currentPassword" ? "current" : field === "newPassword" ? "new" : "confirm"]:
                          !showPasswords[
                            field === "currentPassword" ? "current" : field === "newPassword" ? "new" : "confirm"
                          ],
                      })
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {field === "currentPassword" ? (
                      showPasswords.current ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )
                    ) : field === "newPassword" ? (
                      showPasswords.new ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )
                    ) : showPasswords.confirm ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>
            ))}

            {/* Password Error Messages */}
            {passwordErrors.length > 0 && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <ul className="space-y-2">
                  {passwordErrors.map((error, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-red-700">
                      <X size={14} />
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="w-full md:w-auto px-8 py-3 rounded-lg bg-gradient-to-br from-orange-400 to-orange-500 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
