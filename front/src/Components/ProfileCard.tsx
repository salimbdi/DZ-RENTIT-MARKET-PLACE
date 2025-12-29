"use client"

import type React from "react"

import type { FC } from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { Star, Upload } from "lucide-react"
import ppic from "../assets/profilepic.jpg"
import cpic from "../assets/coverpic.png"

interface StarRatingProps {
  rating: number
  maxRating?: number
}

const StarRating: FC<StarRatingProps> = ({ rating, maxRating = 5 }) => {
  const stars = Array(maxRating)
    .fill(0)
    .map((_, index) => {
      const isFilled = index < rating

      return (
        <Star
          key={index}
          className={`w-5 h-5 transition-colors duration-300 ${
            isFilled ? "text-yellow-400 fill-yellow-400" : "text-gray-300 fill-gray-200"
          }`}
        />
      )
    })

  return <div className="flex items-center space-x-1">{stars}</div>
}

const ProfileCard: FC = () => {
  const [editingCover, setEditingCover] = useState(false)
  const [coverImage, setCoverImage] = useState(cpic)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  }

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setCoverImage(event.target?.result as string)
        setEditingCover(false)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <motion.div
      className="bg-gray-900 rounded-xl shadow-2xl overflow-hidden max-w-4xl mx-auto relative"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* 1. UNIFIED IMAGE CONTAINER */}
      <div className="absolute inset-x-0 top-0 bottom-0 z-0 overflow-hidden">
        <img
          src={coverImage || "/placeholder.svg"}
          alt="Profile Cover"
          className="w-full h-full object-cover transition duration-500 ease-in-out hover:scale-[1.03]"
        />
        <div className="absolute top-60 left-0 w-full h-px bg-white/50"></div>
      </div>

      {/* 2. CONTENT LAYER */}
      <div className="relative z-10 text-white">
        {/* A. Edit Cover Photo Button (Top Right) */}
        {editingCover ? (
          <motion.div
            className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <label className="flex items-center gap-2 cursor-pointer text-purple-800 font-semibold text-sm">
              <Upload size={16} />
              <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
              Upload
            </label>
          </motion.div>
        ) : (
          <motion.button
            className="absolute top-4 right-4 bg-white/90 text-purple-800 font-semibold py-2 px-4 rounded-full text-sm shadow-lg hover:bg-white transition"
            onClick={() => setEditingCover(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Edit Cover Photo
          </motion.button>
        )}

        {/* B. Profile Info Section (Avatar, Name, Rating) */}
        <motion.div className="flex flex-col sm:flex-row items-start pt-[240px] p-6 pr-4 pl-6" variants={itemVariants}>
          {/* Avatar */}
          <motion.div
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-4 border-white ring-4 ring-yellow-500 overflow-hidden shadow-2xl mr-6"
            variants={itemVariants}
            whileHover={{ scale: 1.05, rotate: 2 }}
          >
            <img src={ppic || "/placeholder.svg"} alt="Charles Deo Avatar" className="w-full h-full object-cover" />
          </motion.div>

          {/* Name and Rating */}
          <motion.div className="mt-4 sm:mt-0 flex flex-col justify-center" variants={itemVariants}>
            <h2 className="text-3xl font-bold tracking-tight">Charles Deo</h2>

            <div className="mt-3 flex items-center space-x-6">
              {/* Primary Professional Rating */}
              <motion.div className="flex items-center space-x-2" variants={itemVariants}>
                <StarRating rating={4} />
                <span className="text-sm font-semibold text-gray-200">4.0 ⭐ (247 reviews)</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default ProfileCard
