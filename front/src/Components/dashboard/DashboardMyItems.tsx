"use client"

import { useState } from "react"
import { Package, Edit, Trash2, Eye } from "lucide-react"
import { myItems as initialItems, type DashboardItem } from "../../data/mockDashboardData"

interface DashboardMyItemsProps {
  onAddItem: () => void
  onEditItem: (itemId: number) => void
}

export default function DashboardMyItems({ onAddItem, onEditItem }: DashboardMyItemsProps) {
  const [items, setItems] = useState<DashboardItem[]>(initialItems)
  const [selectedItem, setSelectedItem] = useState<DashboardItem | null>(null)

  const handleView = (item: DashboardItem) => {
    setSelectedItem(item)
    console.log("[v0] Viewing item:", item)
  }

  const handleEdit = (itemId: number) => {
    console.log("[v0] Editing item:", itemId)
    onEditItem(itemId)
  }

  const handleDelete = (itemId: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setItems(items.filter((item) => item.id !== itemId))
      console.log("[v0] Deleted item:", itemId)
    }
  }

  // Status badge styles map
  const statusBadgeStyles: Record<string, string> = {
    active: "bg-green-100 text-green-600",
    rented: "bg-blue-100 text-blue-600",
    inactive: "bg-gray-100 text-gray-500",
  }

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
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover"
              />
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

      {/* Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-5"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-2xl font-bold hover:bg-gray-200 hover:text-gray-900 transition-colors"
              onClick={() => setSelectedItem(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <img
              src={selectedItem.image || "/placeholder.svg"}
              alt={selectedItem.title}
              className="w-full h-72 object-cover rounded-lg mb-6"
            />
            <h2 className="text-2xl font-bold text-gray-900 mb-5">{selectedItem.title}</h2>
            <div className="flex flex-col gap-3 text-gray-700 text-base leading-relaxed">
              <p>
                <strong className="text-gray-900 font-semibold">Category:</strong> {selectedItem.category}
              </p>
              <p>
                <strong className="text-gray-900 font-semibold">Price:</strong> {selectedItem.price} DZ/day
              </p>
              <p>
                <strong className="text-gray-900 font-semibold">Status:</strong> {selectedItem.status}
              </p>
              <p>
                <strong className="text-gray-900 font-semibold">Total Rentals:</strong> {selectedItem.rentals}
              </p>
              <p>
                <strong className="text-gray-900 font-semibold">Rating:</strong> ⭐ {selectedItem.rating}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
