"use client"

import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"
import { ArrowLeft, Heart, MapPin, Star, CheckCircle, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react"
import type { Item, PageName } from "../types"
import { allItems } from "../data/items"
import Header from "../components/Header"
import Footer from "../components/Footer"

interface ItemDetailsPageProps {
  item?: Item
  onNavigate: (page: PageName) => void
  onBack: () => void
  onSelectItem: (item: Item) => void
}

// Mock reviews data
const mockReviews = [
  {
    id: 1,
    user: "Jordan K",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
    rating: 5,
    badge: "Professional",
    timeAgo: "2 months ago",
    borrowed: true,
    text: "Excellent equipment, fast shipping and great communication!",
  },
  {
    id: 2,
    user: "Reuvie B",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Reuvie",
    rating: 5,
    badge: null,
    timeAgo: "3 months ago",
    borrowed: true,
    text: "Very satisfied with the rental. Everything as described.",
  },
  {
    id: 3,
    user: "Sophia M",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia",
    rating: 5,
    badge: null,
    timeAgo: "1 month ago",
    borrowed: true,
    text: "Perfect quality and great value for money. Highly recommended!",
  },
]

export default function ItemDetailsPage({ item: propItem, onNavigate, onBack, onSelectItem }: ItemDetailsPageProps) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuth()

  // Logic to find the item based on URL ID, or fallback to prop, or first item in data
  const item = propItem || allItems.find((i) => i.id === Number(id)) || allItems[0]

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedMonth, setSelectedMonth] = useState(new Date(2025, 11))
  const [pickupDate, setPickupDate] = useState<number | null>(null)
  const [dropoffDate, setDropoffDate] = useState<number | null>(null)
  const [isFavorited, setIsFavorited] = useState(false)

  if (!item) return <div className="pt-32 text-center">Loading...</div>

  const images = [
    item.image || `/placeholder.svg?height=500&width=700&query=${encodeURIComponent(item.title)}`,
    `/placeholder.svg?height=500&width=700&query=${encodeURIComponent(item.title)} detail view`,
  ]

  const moreItems = allItems
    .filter((i) => i.id !== item.id && (i.owner?.name === item.owner?.name || i.category === item.category))
    .slice(0, 3)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return { firstDay, daysInMonth }
  }

  const { firstDay, daysInMonth } = getDaysInMonth(selectedMonth)
  const monthName = selectedMonth.toLocaleString("default", { month: "long", year: "numeric" })

  const handlePrevMonth = () => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))
  const handleNextMonth = () => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))

  const handleDateClick = (day: number) => {
    if (!pickupDate || (pickupDate && dropoffDate)) {
      setPickupDate(day)
      setDropoffDate(null)
    } else if (day > pickupDate) {
      setDropoffDate(day)
    } else {
      setPickupDate(day)
      setDropoffDate(null)
    }
  }

  const isDateInRange = (day: number) => {
    if (!pickupDate || !dropoffDate) return false
    return day > pickupDate && day < dropoffDate
  }

  const handleSendRequest = () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }
    alert(`Booking request sent for ${item.title}!`)
  }

  const handleContact = () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }
    alert(`Opening chat with ${item.owner?.name}...`)
  }

  const keyFeatures = [
    `High quality ${item.category} equipment`,
    "Well maintained and regularly serviced",
    "Includes all necessary accessories",
    "Available for pickup or delivery",
    "Flexible rental periods",
    "Insurance coverage available",
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onNavigate={(page) => onNavigate(page as PageName)} variant="solid" />

      <main className="max-w-6xl mx-auto px-4 py-8 pt-16"> {/* Changed from pt-32 to pt-16 */}
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Back to listings
        </button>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Product images and details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product image carousel */}
            <div className="relative rounded-2xl overflow-hidden bg-slate-200 h-96">
              <img
                src={images[currentImageIndex] || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    className="absolute top-1/2 -translate-y-1/2 left-4 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all"
                    onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    className="absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center transition-all"
                    onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Product title and owner info */}
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">{item.title}</h1>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={item.owner?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=owner"}
                    alt={item.owner?.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm text-slate-600">Owned by</p>
                    <p className="text-lg font-semibold text-slate-900">{item.owner?.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star size={14} className="fill-amber-400 text-amber-400" />
                        <span className="text-sm font-medium text-slate-900">{item.owner?.rating}</span>
                      </div>
                      <span className="text-sm text-slate-500">({item.owner?.rentals} rentals)</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-green-600" />
                    <div>
                      <p className="text-xs text-slate-600">Verified</p>
                      <p className="text-sm font-medium text-slate-900">Identified</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-600">Location</p>
                      <p className="text-sm font-medium text-slate-900">{item.location}</p>
                    </div>
                  </div>
                </div>

                {isAuthenticated && (
                  <button
                    onClick={handleContact}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white border-2 border-slate-300 text-slate-700 hover:border-purple-600 hover:text-purple-600 rounded-lg font-medium transition-all"
                  >
                    <MessageSquare size={18} />
                    Send message
                  </button>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-3">Description</h2>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </div>

            {/* Key features */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Key Features</h2>
              <ul className="space-y-3">
                {keyFeatures.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle size={18} className="text-green-600 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What's included */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">What's Included</h2>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                  {item.title}
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                  User manual and documentation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                  All original accessories
                </li>
              </ul>
            </div>

            {/* Reviews */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Reviews</h2>
                <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">View all</button>
              </div>
              <div className="space-y-4">
                {mockReviews.map((review) => (
                  <div key={review.id} className="pb-4 border-b border-slate-200 last:border-b-0">
                    <div className="flex items-start gap-3 mb-2">
                      <img
                        src={review.avatar || "/placeholder.svg"}
                        alt={review.user}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-slate-900">{review.user}</p>
                          {review.badge && (
                            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                              {review.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                          <span className="text-xs text-slate-500">{review.timeAgo}</span>
                        </div>
                        <p className="text-sm text-slate-600">{review.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* More items from seller */}
            {moreItems.length > 0 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">More items from {item.owner?.name}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {moreItems.map((moreItem) => (
                    <div
                      key={moreItem.id}
                      onClick={() => navigate(`/item/${moreItem.id}`)}
                      className="cursor-pointer group"
                    >
                      <div className="relative rounded-lg overflow-hidden h-40 bg-slate-200 mb-3">
                        <img
                          src={moreItem.image || `/placeholder.svg?height=180&width=200&query=${moreItem.title}`}
                          alt={moreItem.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <p className="text-sm font-medium text-slate-900 line-clamp-2 group-hover:text-purple-600">
                        {moreItem.title}
                      </p>
                      <p className="text-sm font-bold text-amber-600">{moreItem.price} DZD/day</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Calendar and booking - FIXED to stay fixed at top */}
          <div className="lg:col-span-1">
            {/* Pricing card - Changed from sticky to fixed positioning */}
            <div className="lg:sticky lg:top-10 bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4">
              <div className="text-center pb-4 border-b border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Price per day</p>
                <p className="text-3xl font-bold text-amber-600">{item.price} DZD</p>
              </div>

              {/* Calendar */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-100 rounded">
                    <ChevronLeft size={20} />
                  </button>
                  <p className="font-semibold text-slate-900">{monthName}</p>
                  <button onClick={handleNextMonth} className="p-1 hover:bg-slate-100 rounded">
                    <ChevronRight size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-4 text-center text-xs font-medium text-slate-600">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day}>{day}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {[...Array(firstDay)].map((_, i) => (
                    <div key={`empty-${i}`}></div>
                  ))}
                  {[...Array(daysInMonth)].map((_, i) => {
                    const day = i + 1
                    const isPickup = day === pickupDate
                    const isDropoff = day === dropoffDate
                    const inRange = isDateInRange(day)

                    return (
                      <button
                        key={day}
                        onClick={() => handleDateClick(day)}
                        className={`aspect-square rounded text-sm font-medium transition-all ${
                          isPickup || isDropoff
                            ? "bg-purple-600 text-white"
                            : inRange
                              ? "bg-purple-100 text-purple-900"
                              : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3 pt-4">
                {isAuthenticated ? (
                  <>
                    <button
                      onClick={handleSendRequest}
                      disabled={!pickupDate || !dropoffDate}
                      className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white font-semibold py-3 rounded-lg transition-all"
                    >
                      Send Booking Request
                    </button>
                    <button
                      onClick={() => setIsFavorited(!isFavorited)}
                      className="w-full flex items-center justify-center gap-2 border-2 border-slate-300 hover:border-purple-600 text-slate-700 hover:text-purple-600 font-semibold py-3 rounded-lg transition-all"
                    >
                      <Heart size={20} fill={isFavorited ? "currentColor" : "none"} />
                      {isFavorited ? "Saved" : "Save"}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => navigate("/login")}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition-all"
                    >
                      Log in to Book
                    </button>
                    <p className="text-xs text-slate-600 text-center">
                      Sign in to send booking requests and save items
                    </p>
                  </>
                )}
              </div>

              {/* Information banner */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-800">
                <p className="font-semibold mb-1">Free cancellation</p>
                <p>Cancel up to 7 days before your rental. After that, a fee may apply.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer onNavigate={(page) => onNavigate(page as PageName)} />
    </div>
  )
}