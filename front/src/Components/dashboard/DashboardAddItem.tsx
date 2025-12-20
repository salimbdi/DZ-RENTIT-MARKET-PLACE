"use client"

import type React from "react"

import { useState } from "react"
import { Upload, X } from "lucide-react"
import styles from "../../styles/dashboard-add-item.module.css"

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
    <div className={styles.addItem}>
      <div className={styles.header}>
        <h1 className={styles.title}>Add New Item</h1>
        <p className={styles.subtitle}>Fill in the details to list your item for rent</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGrid}>
          {/* Item Name */}
          <div className={styles.formGroup}>
            <label htmlFor="name" className={styles.label}>
              Item Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Canon EOS R5 Camera"
              className={styles.input}
              required
            />
          </div>

          {/* Category */}
          <div className={styles.formGroup}>
            <label htmlFor="category" className={styles.label}>
              Category *
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={styles.select}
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
          <div className={styles.formGroup}>
            <label htmlFor="price" className={styles.label}>
              Daily Price (DZ) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              className={styles.input}
              min="0"
              step="0.01"
              required
            />
          </div>

          {/* Availability */}
          <div className={styles.formGroup}>
            <label htmlFor="availability" className={styles.label}>
              Availability *
            </label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              className={styles.select}
              required
            >
              <option value="available">Available</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </div>

        {/* Description */}
        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.label}>
            Description *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide a detailed description of your item..."
            className={styles.textarea}
            rows={5}
            required
          />
        </div>

        {/* Image Upload */}
        <div className={styles.formGroup}>
          <label className={styles.label}>Images *</label>
          <div className={styles.uploadArea}>
            <input
              type="file"
              id="images"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className={styles.fileInput}
            />
            <label htmlFor="images" className={styles.uploadLabel}>
              <Upload size={32} />
              <span>Click to upload images</span>
              <span className={styles.uploadHint}>PNG, JPG up to 10MB</span>
            </label>
          </div>

          {images.length > 0 && (
            <div className={styles.imagePreview}>
              {images.map((image, index) => (
                <div key={index} className={styles.previewItem}>
                  <img src={image || "/placeholder.svg"} alt={`Preview ${index + 1}`} className={styles.previewImage} />
                  <button type="button" onClick={() => removeImage(index)} className={styles.removeButton}>
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Buttons */}
        <div className={styles.formActions}>
          <button type="button" className={styles.cancelButton}>
            Cancel
          </button>
          <button type="submit" className={styles.submitButton}>
            Publish Item
          </button>
        </div>
      </form>
    </div>
  )
}
