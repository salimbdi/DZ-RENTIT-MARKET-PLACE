"use client"

import { useState } from "react"
import { useParams } from "react-router-dom" // Required for routing
import {
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Shield,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Repeat,
  Plus,
  Minus,
} from "lucide-react"
import type { Item, PageName } from "../types"
import { allItems } from "../data/items"
import Header from "../components/Header"
import Footer from "../components/Footer"

interface ItemDetailsPageProps {
  item?: Item // Added '?' to make it optional for the Router
  onNavigate: (page: PageName) => void
  onBack: () => void
  onSelectItem: (item: Item) => void
}

// Mock reviews data
const mockReviews = [
  { id: 1, user: "Jordan K", avatar: "/user-jordan.jpg", rating: 5, badge: "Professional", timeAgo: "2 months ago", borrowed: true },
  { id: 2, user: "Reuvie B", avatar: "/user-reuvie.jpg", rating: 5, badge: null, badgeIcons: ["VS", "S/S"], timeAgo: "3 months ago", borrowed: true },
  { id: 3, user: "Reuvie B", avatar: "/user-reuvie.jpg", rating: 5, badge: "50", timeAgo: "3 months ago", borrowed: true },
]

export default function ItemDetailsPage({ item: propItem, onNavigate, onBack, onSelectItem }: ItemDetailsPageProps) {
  const { id } = useParams();
  
  // Logic to find the item based on URL ID, or fallback to prop, or first item in data
  const item = propItem || allItems.find(i => i.id === Number(id)) || allItems[0];

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [selectedMonth, setSelectedMonth] = useState(new Date(2025, 11))
  const [pickupDate, setPickupDate] = useState<number | null>(null)
  const [dropoffDate, setDropoffDate] = useState<number | null>(null)

  // Prevents crashes if data is missing
  if (!item) return <div className="pt-32 text-center">Loading...</div>;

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

  const handleSendRequest = () => alert(`Booking request sent for ${item.title}!`)
  const handleContact = () => alert(`Opening chat with ${item.owner?.name}...`)

  const keyFeatures = [
    `High quality ${item.category} equipment`,
    "Well maintained and regularly serviced",
    "Includes all necessary accessories",
    "Available for pickup or delivery",
    "Flexible rental periods",
    "Insurance coverage available",
  ]

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header onNavigate={(page) => onNavigate(page as PageName)} variant="solid" />

      <main className="max-w-[900px] mx-auto px-5 pt-[120px] pb-[60px]">
        <button className="flex items-center gap-2 text-[#a303a0] text-[15px] font-medium mb-6 py-2 transition-opacity hover:opacity-70" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
          <span>Back to listings</span>
        </button>

        <section className="mb-6 bg-white rounded-2xl p-4 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="relative rounded-xl overflow-hidden bg-gray-100">
            <img src={images[currentImageIndex] || "/placeholder.svg"} alt={item.title} className="w-full aspect-video object-cover block" />
            {images.length > 1 && (
              <>
                <button
                  className="absolute top-1/2 -translate-y-1/2 left-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center text-gray-700 transition-all hover:bg-white hover:shadow-lg"
                  onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  className="absolute top-1/2 -translate-y-1/2 right-4 w-10 h-10 bg-white/95 rounded-full flex items-center justify-center text-gray-700 transition-all hover:bg-white hover:shadow-lg"
                  onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </section>

        <h1 className="text-[26px] font-bold text-gray-900 mb-6 leading-tight">{item.title}</h1>

        <section className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-6 mb-8 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <img src={item.owner?.avatar || "/placeholder.svg"} className="w-12 h-12 rounded-full object-cover" />
              <p className="text-[15px] text-gray-600">Owned by <strong className="text-[#a303a0]">{item.owner?.name}</strong></p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2.5 text-[13px] text-gray-500">
                <CheckCircle className="w-4 h-4 text-[#a303a0] mt-0.5" />
                <span>Identified</span>
              </div>
              <div className="flex items-start gap-2.5 text-[13px] text-gray-500">
                <MapPin className="w-4 h-4 text-[#a303a0] mt-0.5" />
                <span>{item.location}</span>
              </div>
            </div>
            <button className="self-start px-6 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700 hover:border-[#a303a0] hover:text-[#a303a0] transition-all" onClick={handleContact}>
              Send message
            </button>
          </div>

          <div className="relative rounded-xl overflow-hidden h-[180px]">
            <img src="/map-location-algeria.jpg" alt="Map" className="w-full h-full object-cover" />
          </div>
        </section>

        {/* ... (Rest of your UI logic for description, calendar, etc.) */}
        <section className="mb-6 p-6 bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] text-center">
            <h2 className="text-[22px] font-bold text-gray-900 mb-4">Select rental period</h2>
            <button className="bg-[#f97316] text-white rounded-full px-10 py-3.5 text-[15px] font-semibold" onClick={handleSendRequest}>
                Send a request
            </button>
        </section>
      </main>

      <Footer onNavigate={(page) => onNavigate(page as PageName)} />
    </div>
  )
}