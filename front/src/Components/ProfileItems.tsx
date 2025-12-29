"use client"

import { type FC, useState } from "react"
import { motion } from "framer-motion"
import { Star, Plus, Trash2 } from "lucide-react"
import i1 from "../assets/item1.png"
import i2 from "../assets/item2.png"
import i3 from "../assets/item3.png"
import i4 from "../assets/item4.png"
import pp from "../assets/profilepic.jpg"

interface RentalItemCardProps {
  id: number
  imageSrc: string
  name: string
  rating: number
  price: string
  profilePicSrc: string
  onRemove?: (id: number) => void
}

interface ProfileItemsProps {
  onAddItem?: () => void
}

const RentalItemCard: FC<RentalItemCardProps> = ({ id, imageSrc, name, rating, price, profilePicSrc, onRemove }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const renderStars = () => {
    const stars = []
    for (let i = 0; i < 5; i++) {
      const isFilled = i < rating
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 transition-colors duration-200 ${
            isFilled ? "text-amber-400 fill-amber-400" : "text-gray-300 fill-gray-100"
          }`}
        />,
      )
    }
    return <div className="flex space-x-0.5">{stars}</div>
  }

  const handleDelete = () => {
    if (onRemove) {
      onRemove(id)
      setShowDeleteConfirm(false)
    }
  }

  return (
    <>
      <motion.div
        className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 h-full flex flex-col hover:shadow-2xl transition-shadow"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        whileHover={{ y: -8, transition: { duration: 0.2 } }}
      >
        {/* Image Container */}
        <div className="relative h-56 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src={imageSrc || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            onError={(e) => {
              e.currentTarget.src = "/placeholder.svg"
            }}
          />

          {/* Profile Pic Overlay */}
          <div className="absolute bottom-3 right-3 w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-lg">
            <img src={profilePicSrc || "/placeholder.svg"} alt="User" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-4">{renderStars()}</div>
          <p className="text-gray-900 font-semibold mb-3 line-clamp-2 text-base flex-1">{name}</p>
          <p className="text-purple-700 font-bold text-lg mb-6">{price}</p>

          <motion.button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full border-2 border-red-200 text-red-600 font-medium py-2.5 rounded-lg text-sm transition-colors hover:bg-red-50 active:scale-95 flex items-center justify-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <Trash2 size={14} />
            Remove
          </motion.button>
        </div>
      </motion.div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <motion.div
            className="bg-white rounded-lg p-6 max-w-sm w-full"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">Remove Item?</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove "{name}" from your rentals? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 border border-gray-300 text-gray-700 font-medium py-2 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 bg-red-600 text-white font-medium py-2 rounded-lg hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}

const ProfileItems: FC<ProfileItemsProps> = ({ onAddItem }) => {
  const [rentalItems, setRentalItems] = useState<RentalItemCardProps[]>([
    {
      id: 1,
      name: "K2 karcher pressure washer",
      rating: 5,
      price: "DZD 80 - 220",
      imageSrc: i1,
      profilePicSrc: pp,
    },
    {
      id: 2,
      name: "Sigma 16-28mm 2.8 e mount - full frame lens",
      rating: 4,
      price: "DZD 160 - 250",
      imageSrc: i2,
      profilePicSrc: pp,
    },
    {
      id: 3,
      name: "Bosch corded drill with bits and extra hand tools",
      rating: 3,
      price: "DZD 150 - 200",
      imageSrc: i3,
      profilePicSrc: pp,
    },
    {
      id: 4,
      name: "DJI Mavic Pro Drone Kit",
      rating: 5,
      price: "DZD 300 - 450",
      imageSrc: i4,
      profilePicSrc: pp,
    },
  ])

  const handleRemoveItem = (id: number) => {
    setRentalItems(rentalItems.filter((item) => item.id !== id))
  }

  const handleAddItemClick = () => {
    if (onAddItem) {
      onAddItem()
    }
  }

  if (rentalItems.length === 0) {
    return (
      <div className="w-full py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse my Rentals</h2>
        <div className="text-center py-20 bg-white rounded-xl border border-gray-200 shadow-lg">
          <p className="text-gray-500 text-lg mb-8">No rentals yet. Start by adding your first item!</p>
          <motion.button
            onClick={handleAddItemClick}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-700 to-purple-800 px-8 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Add new Item
            <Plus size={16} />
          </motion.button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Browse my Rentals</h2>
        <motion.button
          onClick={handleAddItemClick}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-700 to-purple-800 text-white font-semibold py-2.5 px-7 rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 w-fit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={18} />
          Add Item
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {rentalItems.map((item) => (
          <RentalItemCard key={item.id} {...item} onRemove={handleRemoveItem} />
        ))}
      </div>
    </div>
  )
}

export default ProfileItems
