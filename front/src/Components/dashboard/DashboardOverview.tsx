"use client"

import { TrendingUp, Package, ShoppingBag, MessageSquare, DollarSign, Bell, ArrowRight, PlusCircle } from "lucide-react"
import { useState } from "react"

const statsCards = [
  {
    id: 1,
    title: "Total Items",
    value: "12",
    change: "+2 this month",
    icon: Package,
    color: "#a303a0",
  },
  {
    id: 2,
    title: "Total Rentals",
    value: "48",
    change: "+8 this month",
    icon: ShoppingBag,
    color: "#f5a623",
  },
  {
    id: 3,
    title: "Messages",
    value: "23",
    change: "5 unread",
    icon: MessageSquare,
    color: "#803182",
  },
  {
    id: 4,
    title: "Revenue",
    value: "245,000 DZ",
    change: "+12% this month",
    icon: DollarSign,
    color: "#5a2360",
  },
]

const recentRequests = [
  {
    id: 1,
    renter: "Sarah Johnson",
    item: "Canon EOS R5 Camera",
    date: "2025-01-15",
    status: "pending",
    price: "8,500 DZ",
  },
  {
    id: 2,
    renter: "Mike Chen",
    item: "DJI Mavic 3 Drone",
    date: "2025-01-14",
    status: "accepted",
    price: "12,000 DZ",
  },
  {
    id: 3,
    renter: "Emma Wilson",
    item: "Sony A7 III Camera",
    date: "2025-01-13",
    status: "pending",
    price: "7,500 DZ",
  },
  {
    id: 4,
    renter: "James Brown",
    item: "GoPro Hero 11",
    date: "2025-01-12",
    status: "accepted",
    price: "4,500 DZ",
  },
]

const notifications = [
  {
    id: 1,
    message: "New rental request for Canon EOS R5",
    time: "2 hours ago",
  },
  {
    id: 2,
    message: "Mike Chen sent you a message",
    time: "5 hours ago",
  },
  {
    id: 3,
    message: "Emma Wilson left you a 5-star review",
    time: "1 day ago",
  },
]

interface DashboardOverviewProps {
  onNavigate?: (section: string) => void
}

export default function DashboardOverview({ onNavigate }: DashboardOverviewProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <div className="max-w-[1400px] w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Overview</h1>
        <p className="text-gray-500">Welcome back! Here's what's happening with your rentals.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <button
          onClick={() => (window.location.href = "/marketplace")}
          className="bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl p-6 hover:shadow-lg transition-all text-left group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">Browse Marketplace</h3>
              <p className="text-purple-100 text-sm">Discover items to rent</p>
            </div>
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={24} />
          </div>
        </button>

        <button
          onClick={() => onNavigate?.("add-item")}
          className="bg-white border-2 border-purple-600 text-purple-600 rounded-xl p-6 hover:bg-purple-50 transition-all text-left group"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">Add New Item</h3>
              <p className="text-gray-600 text-sm">List something to rent</p>
            </div>
            <PlusCircle className="group-hover:scale-110 transition-transform" size={24} />
          </div>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statsCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.id}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all cursor-pointer"
              onMouseEnter={() => setHoveredCard(stat.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-500 mb-2">{stat.title}</p>
                  <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
                </div>

                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center transition-transform"
                  style={{
                    backgroundColor: `${stat.color}15`,
                    color: stat.color,
                    transform: hoveredCard === stat.id ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  <Icon size={24} />
                </div>
              </div>

              <p className="flex items-center gap-1 text-sm font-medium text-emerald-500">
                <TrendingUp size={14} />
                {stat.change}
              </p>
            </div>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        {/* Recent Requests */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-900">Recent Requests</h2>
            <button className="text-sm font-medium text-[#a303a0] hover:opacity-80">View all</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  {["Renter", "Item", "Date", "Status", "Price"].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {recentRequests.map((request) => (
                  <tr key={request.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-4 text-sm text-gray-900">{request.renter}</td>
                    <td className="px-4 py-4 text-sm">{request.item}</td>
                    <td className="px-4 py-4 text-sm">{request.date}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize
                          ${
                            request.status === "pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : request.status === "accepted"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-600"
                          }
                        `}
                      >
                        {request.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm font-semibold text-[#a303a0]">{request.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-semibold text-gray-900">Recent Notifications</h2>
            <button className="text-sm font-medium text-[#a303a0] hover:opacity-80">View all</button>
          </div>

          <div className="flex flex-col gap-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className="flex gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#a303a0] text-white flex items-center justify-center shrink-0">
                  <Bell size={16} />
                </div>

                <div className="flex-1">
                  <p className="text-sm text-gray-900 mb-1">{notification.message}</p>
                  <span className="text-xs text-gray-400">{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
