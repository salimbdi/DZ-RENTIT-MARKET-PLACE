"use client"

import { useState } from "react"
import {
  Search,
  User,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Heart,
  Edit2,
  ShoppingBag,
  MessageCircle,
  Plus,
  X,
} from "lucide-react"
import type { PageName } from "../types"
import { useAuth } from "../contexts/AuthContext"

interface ProfilePageProps {
  onNavigate: (page: PageName) => void
  isOwner?: boolean
}

interface UserProfile {
  name: string
  gender: string
  birthDate: string
  address: string
  email: string
  phone: string
  bio: string
  rating: number
  coverPhoto: string
  avatar: string
}

interface UserItem {
  id: number
  title: string
  image: string
  priceRange: string
  rating: number
}

const initialUserProfile: UserProfile = {
  name: "Charles Deo",
  gender: "Male",
  birthDate: "June 26, 1980",
  address: "2239 Hog Camp Road, Schaumburg",
  email: "charles5182@ummoh.com",
  phone: "33757005467",
  bio: `Hi, I'm Charles Deo! I'm passionate about sharing and connecting with people through the items I own. I believe that the best way to make life easier and more sustainable is by lending what we have to others who need it, instead of letting things sit unused. Every item I share is cared for carefully, and I make sure each rental experience is safe, smooth, and enjoyable for everyone involved.

I enjoy seeing how my belongings can help others—whether it's for a project, an event, or just trying something new without committing to buying it. For me, renting isn't just about items; it's about building trust, fostering a sense of community, and creating opportunities for people to make the most of what they need. I'm always happy to answer questions, give tips, and make sure each transaction feels personal and hassle-free.

Let's make borrowing and lending simple, responsible, and fun. I'm excited to share my things with you and help you get exactly what you need when you need it!`,
  rating: 5,
  coverPhoto: "/stylish-man-in-sweater-cover-photo.jpg",
  avatar: "/placeholder-user.jpg",
}

const initialUserItems: UserItem[] = [
  {
    id: 1,
    title: "K2 karcher pressure washer",
    image: "/yellow-karcher-pressure-washer.jpg",
    priceRange: "DZD 80- 220/ day",
    rating: 5,
  },
  {
    id: 2,
    title: "Sigma 16-28mm 2.8 - sony e mount - full frame lens",
    image: "/camera-lenses-sigma-sony.jpg",
    priceRange: "DZD 160 - 250/ day",
    rating: 5,
  },
  {
    id: 3,
    title: "Bosch corded drill with bits and extra hand tools",
    image: "/bosch-drill-power-tools.jpg",
    priceRange: "DZD 150 - 200/ day",
    rating: 5,
  },
]

const suggestedUsers = [
  { id: 1, name: "Eddie Lobanovskiy", email: "lobanovskiy@gmail.com", avatar: "/placeholder-user.jpg" },
  { id: 2, name: "Alexey Stave", email: "alexeyst@gmail.com", avatar: "/placeholder-user.jpg" },
  { id: 3, name: "Anton Tkacheve", email: "tkacheveanton@gmail.com", avatar: "/placeholder-user.jpg" },
]

const activeUsers = [
  { id: 1, name: "Shelby Goode", status: "Online", time: "2 min ago", avatar: "/placeholder-user.jpg" },
  { id: 2, name: "Robert Bacins", status: "Busy", time: "8 min ago", avatar: "/placeholder-user.jpg" },
  { id: 3, name: "John Carilo", status: "Online", time: "20 min ago", avatar: "/placeholder-user.jpg" },
  { id: 4, name: "Adriene Watson", status: "Online", time: "25 min ago", avatar: "/placeholder-user.jpg" },
]

export default function ProfilePage({ onNavigate, isOwner = true }: ProfilePageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [userRating, setUserRating] = useState(0)
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile)
  const [userItems, setUserItems] = useState<UserItem[]>(initialUserItems)
  const [showEditProfileModal, setShowEditProfileModal] = useState(false)
  const [showEditBioModal, setShowEditBioModal] = useState(false)
  const [editProfileData, setEditProfileData] = useState({ ...userProfile })
  const [editBioText, setEditBioText] = useState(userProfile.bio)
  const { logout } = useAuth()

  const handleLogout = () => {
    logout()
  }

  const handleSaveProfile = () => {
    setUserProfile({ ...editProfileData })
    setShowEditProfileModal(false)
  }

  const handleSaveBio = () => {
    setUserProfile({ ...userProfile, bio: editBioText })
    setShowEditBioModal(false)
  }

  const handleRemoveItem = (itemId: number) => {
    setUserItems(userItems.filter((item) => item.id !== itemId))
  }

  const handleAddNewItem = () => {
    onNavigate("dashboard-add-item")
  }

  const handleEditCoverPhoto = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          setUserProfile({ ...userProfile, coverPhoto: event.target?.result as string })
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="mx-auto flex max-w-[1400px] items-center gap-5 px-5 py-2.5">
          <div className="flex shrink-0 cursor-pointer items-center" onClick={() => onNavigate("home")}>
            <img src="/logo o.svg" alt="Dz-RentIT" className="h-[60px] w-[60px] object-contain" />
          </div>

          <div className="relative hidden flex-1 max-w-[600px] md:block">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#803182]" size={16} />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-[#e0e0e0] bg-[#f9f9f9] py-2.5 pl-10 pr-3.5 text-sm outline-none focus:border-[#803182] focus:bg-white"
            />
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-sm font-semibold text-gray-800">{userProfile.name}</span>
              <span className="cursor-pointer text-[12px] text-gray-500 hover:text-[#803182]" onClick={handleLogout}>
                Log out
              </span>
            </div>
            <div className="h-[42px] w-[42px] overflow-hidden rounded-full border-2 border-[#f5a623]">
              <img
                src={userProfile.avatar || "/placeholder.svg"}
                alt={userProfile.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1400px] grid grid-cols-[200px_1fr_260px] gap-5 px-5 py-5 md:grid-cols-1">
        {/* Left Sidebar - About */}
        <aside className="flex flex-col gap-4">
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-800">About</h3>
              {isOwner && (
                <button
                  onClick={() => setShowEditProfileModal(true)}
                  className="rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700 hover:border-[#803182] hover:text-[#803182]"
                >
                  Edit Profile
                </button>
              )}
            </div>

            <div className="flex flex-col gap-3 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <User size={16} className="text-gray-500" />
                <span className="text-gray-700">{userProfile.gender}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} className="text-gray-500" />
                <span className="text-gray-700">Born {userProfile.birthDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-gray-500" />
                <span className="text-gray-700">{userProfile.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail size={16} className="text-gray-500" />
                <span className="text-gray-700">{userProfile.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={16} className="text-gray-500" />
                <span className="text-gray-700">{userProfile.phone}</span>
              </div>
            </div>

            {isOwner ? (
              <div className="flex gap-2">
                <button className="flex flex-1 items-center justify-center gap-1 rounded border border-gray-200 bg-gray-50 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100">
                  <ShoppingBag size={14} />
                  Basket
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded border border-gray-200 bg-gray-50 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100">
                  <MessageCircle size={14} />
                  Messages
                </button>
              </div>
            ) : (
              <button className="w-full rounded border border-gray-200 bg-gray-50 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
                Send message
              </button>
            )}
          </div>
        </aside>

        {/* Center Content */}
        <div className="flex flex-col gap-4">
          {/* Cover Photo Section */}
          <div className="relative rounded-lg bg-white shadow-sm overflow-hidden">
            <div className="relative h-48">
              <img
                src={userProfile.coverPhoto || "/placeholder.svg"}
                alt="Cover"
                className="h-full w-full object-cover"
              />
              {isOwner && (
                <button
                  onClick={handleEditCoverPhoto}
                  className="absolute right-4 top-4 rounded bg-black/50 px-3 py-2 text-xs font-medium text-white hover:bg-black/70"
                >
                  Edit Cover Photo
                </button>
              )}
            </div>

            <div className="relative -mt-12 px-6 pb-6">
              <div className="flex items-end gap-4">
                <img
                  src={userProfile.avatar || "/placeholder.svg"}
                  alt={userProfile.name}
                  className="h-24 w-24 rounded-full border-4 border-white shadow-md object-cover"
                />
                <div className="pb-2">
                  <h1 className="text-2xl font-bold text-gray-900">{userProfile.name}</h1>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Heart
                        key={star}
                        size={16}
                        fill={star <= userProfile.rating ? "#e74c3c" : "none"}
                        stroke={star <= userProfile.rating ? "#e74c3c" : "#ccc"}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-base font-semibold text-gray-800">Bio</h3>
              {isOwner && (
                <button
                  onClick={() => setShowEditBioModal(true)}
                  className="flex items-center gap-1 rounded border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700 hover:border-[#803182] hover:text-[#803182]"
                >
                  <Edit2 size={12} />
                  Edit
                </button>
              )}
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">{userProfile.bio}</p>
          </div>

          {/* Rate section for visitors */}
          {!isOwner && (
            <div className="rounded-lg bg-white p-4 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-gray-800">Rate</h3>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Heart
                    key={star}
                    size={24}
                    fill={star <= userRating ? "#e74c3c" : "none"}
                    stroke={star <= userRating ? "#e74c3c" : "#e74c3c"}
                    onClick={() => setUserRating(star)}
                    className="cursor-pointer"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="flex flex-col gap-4">
          {/* You might know */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-base font-semibold text-gray-800">You might know</h3>
            <div className="flex flex-col gap-3">
              {suggestedUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-2">
                  <img
                    src={user.avatar || "/placeholder.svg"}
                    alt={user.name}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-800">{user.name}</p>
                    <p className="text-[11px] text-gray-500">{user.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Users */}
          <div className="rounded-lg bg-white p-4 shadow-sm">
            <h3 className="mb-3 text-base font-semibold text-gray-800">Active</h3>
            <div className="flex flex-col gap-2">
              {activeUsers.map((user) => (
                <div key={user.id} className="flex items-center gap-2">
                  <div className="relative shrink-0">
                    <img
                      src={user.avatar || "/placeholder.svg"}
                      alt={user.name}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                    <span
                      className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-white ${
                        user.status === "Online" ? "bg-green-500" : "bg-yellow-500"
                      }`}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-800">{user.name}</p>
                    <p className="text-[11px] text-gray-500">{user.status}</p>
                  </div>
                  <span className="text-[10px] text-gray-400">{user.time}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Browse my Rentals - Only for owner */}
      {isOwner && (
        <section className="mx-auto max-w-[1400px] px-5 py-8">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Browse my Rentals</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-6">
            {userItems.map((item) => (
              <div key={item.id} className="rounded-lg bg-white shadow-sm overflow-hidden">
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="h-full w-full object-cover" />
                  <div className="absolute bottom-2 left-2 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Heart
                        key={star}
                        size={12}
                        fill={star <= item.rating ? "#e74c3c" : "none"}
                        stroke={star <= item.rating ? "#e74c3c" : "#ccc"}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-2 right-2 h-6 w-6 overflow-hidden rounded-full border border-white">
                    <img src={userProfile.avatar || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="mb-1 text-sm font-semibold text-gray-900">{item.title}</h4>
                  <p className="mb-4 text-xs text-gray-600">{item.priceRange}</p>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    className="w-full rounded border border-red-300 bg-red-50 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleAddNewItem}
            className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-br from-[#f5a623] to-[#ee8c1d] px-6 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            Add new Item
            <Plus size={16} />
          </button>
        </section>
      )}

      <footer className="border-t border-gray-200 bg-gradient-to-br from-[#920492] to-[#4d104d] text-white py-12 px-5 mt-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 cursor-pointer" onClick={() => onNavigate("home")}>
                <img src="/logo o.svg" alt="Dz-RentIT" className="h-20 w-auto" />
              </div>
              <p className="mb-3 text-sm leading-relaxed text-white/90">
                Smart peer-to-peer item sharing and renting for owners and renters accross Algeria
              </p>
              <div className="flex flex-col gap-2 text-sm text-white/90">
                <p className="flex items-center gap-2">
                  <MapPin size={14} /> Algiers, Algeria
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={14} /> contact@rent-it.dz
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={14} /> +213 (0) 21 xx xx xx
                </p>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-[#f5a623]">Solutions</h4>
              <ul className="flex flex-col gap-2 text-sm text-white/90">
                <li className="hover:text-white">Rent Items</li>
                <li className="hover:text-white">Share Belongings</li>
                <li className="hover:text-white">Flexible Booking</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-[#f5a623]">Platform</h4>
              <ul className="flex flex-col gap-2 text-sm text-white/90">
                <li className="hover:text-white">Dashboard</li>
                <li className="hover:text-white">Availability</li>
                <li className="hover:text-white">Item Management</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-lg font-semibold text-[#f5a623]">Company</h4>
              <ul className="flex flex-col gap-2 text-sm text-white/90">
                <li className="hover:text-white">About Us</li>
                <li className="hover:text-white">Our Vision</li>
                <li className="hover:text-white">Contact</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-6 flex items-center justify-between text-sm text-white/90 md:flex-col md:gap-4 md:text-center">
            <p>@2025 Dz-RentIT All rights reserved</p>
            <div className="flex gap-6">
              <span className="cursor-pointer hover:text-white">Privacy</span>
              <span className="cursor-pointer hover:text-white">Terms</span>
              <span className="cursor-pointer hover:text-white">Security</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Edit Profile Modal */}
      {showEditProfileModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowEditProfileModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-gray-900">Edit Profile</h3>
              <button onClick={() => setShowEditProfileModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={20} />
              </button>
            </div>

            <div className="mb-6 flex flex-col gap-4">
              {[
                { label: "Name", key: "name" as const },
                { label: "Gender", key: "gender" as const },
                { label: "Birth Date", key: "birthDate" as const },
                { label: "Address", key: "address" as const },
                { label: "Email", key: "email" as const },
                { label: "Phone", key: "phone" as const },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                  <input
                    type={field.key === "email" ? "email" : "text"}
                    value={editProfileData[field.key]}
                    onChange={(e) =>
                      setEditProfileData({
                        ...editProfileData,
                        [field.key]: e.target.value,
                      })
                    }
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-[#a303a0] focus:outline-none focus:ring-2 focus:ring-[#a303a0]/10"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-3 justify-end border-t border-gray-200 pt-4">
              <button
                onClick={() => setShowEditProfileModal(false)}
                className="rounded border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="rounded bg-gradient-to-br from-[#f5a623] to-[#ee8c1d] px-6 py-2 text-sm font-medium text-white hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Bio Modal */}
      {showEditBioModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowEditBioModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
              <h3 className="text-xl font-bold text-gray-900">Edit Bio</h3>
              <button onClick={() => setShowEditBioModal(false)} className="text-gray-500 hover:text-gray-700">
                <X size={20} />
              </button>
            </div>

            <div className="mb-6">
              <textarea
                value={editBioText}
                onChange={(e) => setEditBioText(e.target.value)}
                rows={8}
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm resize-none focus:border-[#a303a0] focus:outline-none focus:ring-2 focus:ring-[#a303a0]/10"
              />
            </div>

            <div className="flex gap-3 justify-end border-t border-gray-200 pt-4">
              <button
                onClick={() => setShowEditBioModal(false)}
                className="rounded border border-gray-300 px-6 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveBio}
                className="rounded bg-gradient-to-br from-[#f5a623] to-[#ee8c1d] px-6 py-2 text-sm font-medium text-white hover:shadow-lg hover:-translate-y-0.5 transition"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
