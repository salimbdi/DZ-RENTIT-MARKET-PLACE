"use client"

import { useState } from "react"
import { Check, X, Clock, Calendar } from "lucide-react"
import { rentalRequests as initialRequests, type RentalRequest } from "../../data/mockDashboardData"

export default function DashboardMyRentals() {
  const [requests, setRequests] = useState<RentalRequest[]>(initialRequests)

  const handleAccept = (id: number) => {
    setRequests(
      requests.map((request) =>
        request.id === id ? { ...request, status: "accepted" as const } : request
      )
    )
    console.log("[v0] Accepted rental:", id)
  }

  const handleDecline = (id: number) => {
    setRequests(
      requests.map((request) =>
        request.id === id ? { ...request, status: "declined" as const } : request
      )
    )
    console.log("[v0] Declined rental:", id)
  }

  const statusBadgeStyles: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-600",
    accepted: "bg-green-100 text-green-600",
    declined: "bg-red-100 text-red-600",
  }

  return (
    <div className="max-w-[1200px] mx-auto p-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Rentals</h1>
        <p className="text-gray-500 text-base">Manage your rental requests and bookings</p>
      </div>

      {/* Rentals List */}
      <div className="flex flex-col gap-5">
        {requests.map((request) => (
          <div
            key={request.id}
            className="bg-white rounded-xl border border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-[2fr_2fr_1fr] gap-6 items-center"
          >
            {/* Item Info */}
            <div className="flex gap-4 items-center">
              <img
                src={request.item.image || "/placeholder.svg"}
                alt={request.item.title}
                className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-3">{request.item.title}</h3>
                <div className="flex items-center gap-2">
                  <div
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-900 to-purple-700 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0"
                    title={request.renter.name}
                  >
                    {request.renter.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{request.renter.name}</p>
                    <p className="text-xs text-gray-500">⭐ {request.renter.rating}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Rental Details */}
            <div className="flex flex-col gap-4">
              <div className="flex gap-2 items-start">
                <Calendar size={16} className="text-gray-400 mt-[2px] flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Rental Period</p>
                  <p className="text-sm font-medium text-gray-900">
                    {request.startDate} → {request.endDate}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 items-start">
                <Clock size={16} className="text-gray-400 mt-[2px] flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Requested</p>
                  <p className="text-sm font-medium text-gray-900">{request.requestDate}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-1">Total Price</p>
                <p className="text-2xl font-extrabold text-purple-900">
                  {request.totalPrice.toLocaleString()} DZ
                </p>
              </div>
            </div>

            {/* Status Section */}
            <div className="flex flex-col gap-3 items-end lg:items-end">
              <div
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold capitalize ${
                  statusBadgeStyles[request.status] || ""
                }`}
              >
                {request.status === "pending" && <Clock size={14} />}
                {request.status === "accepted" && <Check size={14} />}
                {request.status === "declined" && <X size={14} />}
                <span>{request.status}</span>
              </div>

              {request.status === "pending" && (
                <div className="flex flex-col gap-2 w-full lg:w-auto">
                  <button
                    onClick={() => handleAccept(request.id)}
                    className="flex items-center justify-center gap-1.5 bg-green-500 text-white py-2 px-5 rounded-md text-sm font-semibold hover:bg-green-600 transition-colors"
                  >
                    <Check size={16} />
                    Accept
                  </button>
                  <button
                    onClick={() => handleDecline(request.id)}
                    className="flex items-center justify-center gap-1.5 border border-red-300 text-red-600 py-2 px-5 rounded-md text-sm font-semibold hover:bg-red-100 transition-colors"
                  >
                    <X size={16} />
                    Decline
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
