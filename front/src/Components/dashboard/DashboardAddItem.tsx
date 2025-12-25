"use client"

import React, { useState } from "react"
import { Upload, X } from "lucide-react"

interface DashboardAddItemProps {
  onSuccess: () => void
}

const categories = [
  "Photography",
  "Drones",
  "Action Cameras",
  "Laptops",
  "Gaming",
  "Audio Equipment",
  "Video Equipment",
  "Camping Gear",
  "Sports Equipment",
  "Tools",
]

export default function DashboardAddItem({ onSuccess }: DashboardAddItemProps) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    availability: "available",
  })
  const [images, setImages] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setImages([...images, ...newImages])
    }
  }

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData, images)

    // Reset form
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      availability: "available",
    })
    setImages([])

    onSuccess()
  }

  return (
    <div className="max-w-[900px] mx-auto px-4">
      {/* Header */}
      <div className="mb-8 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Add New Item</h1>
        <p className="text-base text-gray-500">Fill in the details to list your item for rent</p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl p-8 border border-gray-300"
      >
        {/* Grid for inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-6 mb-6">
          {/* Item Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-semibold text-gray-900">
              Item Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Canon EOS R5 Camera"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label htmlFor="category" className="text-sm font-semibold text-gray-900">
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="flex flex-col gap-2">
            <label htmlFor="price" className="text-sm font-semibold text-gray-900">
              Daily Price (DZ) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            />
          </div>

          {/* Availability */}
          <div className="flex flex-col gap-2">
            <label htmlFor="availability" className="text-sm font-semibold text-gray-900">
              Availability *
            </label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700"
              required
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="description" className="text-sm font-semibold text-gray-900">
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a detailed description of your item..."
            rows={5}
            className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm text-gray-900 bg-white transition resize-y focus:outline-none focus:ring-2 focus:ring-purple-700 focus:border-purple-700 font-sans"
            required
          />
        </div>

        {/* Image Upload */}
        <div className="flex flex-col gap-3 mb-6">
          <label className="text-sm font-semibold text-gray-900">Images *</label>

          <div className="relative">
            <input
              type="file"
              id="images"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
            />
            <label
              htmlFor="images"
              className="flex flex-col items-center justify-center gap-3 p-12 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 text-gray-500 cursor-pointer transition hover:border-purple-700 hover:bg-purple-50"
            >
              <Upload size={32} />
              <span>Click to upload images</span>
              <span className="text-xs text-gray-400">PNG, JPG up to 10MB</span>
            </label>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {images.map((image, index) => (
                <div key={index} className="relative aspect-square rounded-md overflow-hidden border border-gray-300">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-black bg-opacity-60 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700 transition"
                    aria-label={`Remove image ${index + 1}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-end border-t border-gray-300 pt-6">
          <button
            type="button"
            className="px-6 py-3 border border-gray-300 rounded-md text-sm font-semibold text-gray-500 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-8 py-3 bg-gradient-to-tr from-yellow-400 to-yellow-600 text-white rounded-md text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-transform"
          >
            Publish Item
          </button>
        </div>
      </form>
    </div>
  )
}
