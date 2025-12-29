"use client"

import type { FC } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

const ProfileBioCard: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  const userBio = `Hi, I'm Charles Deo! I'm passionate about sharing and connecting with people through the items I own. I believe that the best way to make life easier and more sustainable is by lending what we have to others who need it, instead of letting things sit unused. Every item I share is cared for carefully, and I make sure each rental experience is safe, smooth, and enjoyable for everyone involved.

I enjoy seeing how my belongings can help others—whether it's for a project, an event, or just trying something new without committing to buying it. For me, renting isn't just about items; it's about building trust, fostering a sense of community, and creating opportunities for people to make the most of what they need.`

  const previewText = userBio.substring(0, 280) + "..."

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, duration: 0.5 },
    },
  }

  return (
    <motion.div
      className="bg-white p-6 md:p-8 rounded-2xl shadow-lg overflow-hidden w-full border border-gray-100"
      initial="hidden"
      animate="visible"
      variants={cardVariants}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">About Me</h3>

        <motion.button
          className="border-2 border-purple-700 text-purple-700 font-semibold py-2 px-6 rounded-lg text-sm transition-all hover:bg-purple-50 active:scale-95 w-fit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Edit
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={isExpanded ? "expanded" : "collapsed"}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-gray-700 leading-relaxed text-base">{isExpanded ? userBio : previewText}</p>
        </motion.div>
      </AnimatePresence>

      {!isExpanded && (
        <motion.button
          onClick={() => setIsExpanded(true)}
          className="mt-4 text-purple-700 font-semibold text-sm hover:text-purple-800 transition-colors"
          whileHover={{ x: 4 }}
        >
          Read more →
        </motion.button>
      )}

      {isExpanded && (
        <motion.button
          onClick={() => setIsExpanded(false)}
          className="mt-4 text-gray-600 font-semibold text-sm hover:text-gray-700 transition-colors"
          whileHover={{ x: -4 }}
        >
          ← Show less
        </motion.button>
      )}
    </motion.div>
  )
}

export default ProfileBioCard
