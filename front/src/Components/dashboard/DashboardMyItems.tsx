"use client"

import { useState } from "react"
import { Package, Edit, Trash2, Eye, ChevronLeft, ChevronRight, Star } from "lucide-react"
import { myItems as initialItems, type DashboardItem } from "../../data/mockDashboardData"

interface DashboardMyItemsProps {
  onAddItem: () => void
  onEditItem: (itemId: number) => void
}

export default function DashboardMyItems({ onAddItem, onEditItem }: DashboardMyItemsProps) {
  const [items, setItems] = useState<DashboardItem[]>(initialItems)
  const [selectedItem, setSelectedItem] = useState<DashboardItem | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const handleView = (item: DashboardItem) => {
    setSelectedItem(item)
    setCurrentImageIndex(0)
  }

  const handleEdit = (itemId: number) => {
    console.log(" Editing item:", itemId)
    onEditItem(itemId)
  }

  const handleDelete = (itemId: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setItems(items.filter((item) => item.id !== itemId))
      console.log(" Deleted item:", itemId)
    }
  }

  const statusBadgeStyles: Record<string, string> = {
    active: "bg-green-100 text-green-600",
    rented: "bg-blue-100 text-blue-600",
    inactive: "bg-gray-100 text-gray-500",
  }

  // Mock images for gallery
  const images = selectedItem
    ? [
        selectedItem.image || "/placeholder.svg",
        `/placeholder.svg?height=500&width=700&query=${encodeURIComponent(selectedItem.title)} detail`,
      ]
    : []

  return (
    <div className="max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Items</h1>
          <p className="text-gray-500 text-base">Manage your rental listings</p>
        </div>
        <button
          onClick={onAddItem}
          className="flex items-center gap-2 bg-gradient-to-br from-yellow-400 to-yellow-600 text-white px-6 py-3 rounded-lg text-sm font-semibold shadow-lg
                     hover:shadow-xl hover:-translate-y-0.5 transition-transform duration-200"
        >
          <Package size={20} />
          Add New Item
        </button>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-transform duration-200"
          >
            <div className="relative h-48 overflow-hidden">
              <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
              <div
                className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold capitalize ${statusBadgeStyles[item.status] || ""}`}
              >
                {item.status}
              </div>
            </div>

            <div className="p-5">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1 leading-snug">{item.title}</h3>
                <span className="text-sm text-gray-500">{item.category}</span>
              </div>

              <div className="grid grid-cols-3 gap-3 border-y border-gray-100 py-4 mb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Price</span>
                  <span className="text-sm font-semibold text-gray-900">{item.price} DZ/day</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Rentals</span>
                  <span className="text-sm font-semibold text-gray-900">{item.rentals}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Rating</span>
                  <span className="text-sm font-semibold text-gray-900">⭐ {item.rating}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleView(item)}
                  className="flex-1 flex items-center justify-center gap-1 bg-gray-100 border border-gray-300 rounded-md py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
                >
                  <Eye size={16} />
                  View
                </button>
                <button
                  onClick={() => handleEdit(item.id)}
                  className="flex-1 flex items-center justify-center gap-1 bg-gray-100 border border-gray-300 rounded-md py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
                >
                  <Edit size={16} />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 flex items-center justify-center gap-1 bg-red-50 border border-red-300 rounded-md py-2 text-sm font-medium text-red-600 hover:bg-red-100 hover:border-red-400 transition-colors"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Modal - Styled like ItemDetailsPage */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="sticky top-4 right-4 z-10 float-right w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 hover:text-gray-900 transition-colors m-4"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
            >
              ×
            </button>

            {/* Image Gallery */}
            <div className="relative bg-gray-100">
              <div className="relative w-full aspect-video overflow-hidden">
                <img
                  src={images[currentImageIndex] || "/placeholder.svg"}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 shadow-lg"
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 shadow-lg"
                      onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex gap-3 p-4">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        idx === currentImageIndex ? "border-purple-600" : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`${selectedItem.title} ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Item Details */}
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedItem.title}</h2>
              <p className="text-gray-600 mb-6">{selectedItem.category}</p>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
                <div>
                  <span className="block text-xs text-gray-500 font-semibold uppercase">Price</span>
                  <span className="block text-2xl font-bold text-orange-600">{selectedItem.price} DZ</span>
                  <span className="text-xs text-gray-500">/day</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 font-semibold uppercase">Rentals</span>
                  <span className="block text-2xl font-bold text-gray-900">{selectedItem.rentals}</span>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 font-semibold uppercase">Rating</span>
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < selectedItem.rating ? "#f97316" : "none"}
                        color={i < selectedItem.rating ? "#f97316" : "#d1d5db"}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 mt-1">{selectedItem.rating}/5</span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm">
                  <span className="font-semibold text-gray-900">Status: </span>
                  <span
                    className={`capitalize font-medium ${
                      selectedItem.status === "active"
                        ? "text-green-600"
                        : selectedItem.status === "rented"
                          ? "text-blue-600"
                          : "text-gray-600"
                    }`}
                  >
                    {selectedItem.status}
                  </span>
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    handleEdit(selectedItem.id)
                    setSelectedItem(null)
                  }}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  <Edit className="inline-block mr-2 w-4 h-4" />
                  Edit Item
                </button>
                <button
                  onClick={() => {
                    handleDelete(selectedItem.id)
                    setSelectedItem(null)
                  }}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors"
                >
                  <Trash2 className="inline-block mr-2 w-4 h-4" />
                  Delete Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
