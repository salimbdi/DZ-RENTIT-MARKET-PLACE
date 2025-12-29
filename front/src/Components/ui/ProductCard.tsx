"use client"

import React from "react"
import { useNavigate } from "react-router-dom"
import { Heart, Star, MapPin, Clock, Shield } from "lucide-react"
import type { Item } from "../../types"

interface ProductCardProps {
  item: Item
  onSelect?: (item: Item) => void
  onFavorite?: (item: Item) => void
}

export default function ProductCard({ item, onSelect, onFavorite }: ProductCardProps) {
  const [isFavorited, setIsFavorited] = React.useState(false)
  const navigate = useNavigate()

  const handleClick = () => {
    onSelect?.(item)
    navigate(`/item/${item.id}`)
  }

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFavorited(!isFavorited)
    onFavorite?.(item)
  }

  const cityName = item.location.split(",")[0].trim()

  return (
    <article
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer 
                 transition-all duration-300 ease-in-out hover:-translate-y-1 border border-slate-200 hover:border-amber-400"
      onClick={handleClick}
    >
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={
            item.image ||
            `/placeholder.svg?height=220&width=300&query=${encodeURIComponent(item.title) || "rental item"}`
          }
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        <button
          onClick={handleFavoriteClick}
          aria-label="Add to favorites"
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center 
                      transition-all duration-200 backdrop-blur-sm
                      ${
                        isFavorited
                          ? "bg-red-500 text-white"
                          : "bg-white/90 text-slate-400 hover:text-red-500 hover:scale-110"
                      }`}
        >
          <Heart className="w-5 h-5" fill={isFavorited ? "currentColor" : "none"} />
        </button>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-slate-700 px-3 py-1.5 rounded-full text-xs font-medium">
          <MapPin className="w-3 h-3" />
          <span>{cityName}</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div>
          <h3
            className="text-sm font-bold text-slate-900 mb-1 leading-tight line-clamp-2 group-hover:text-purple-600 transition-colors"
            title={item.title}
          >
            {item.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Clock size={12} />
            <span>Available now</span>
          </div>
        </div>

        <div className="flex justify-between items-end pt-2 border-t border-slate-100">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Price per day</span>
            <p className="text-lg font-bold text-amber-600">{item.price} DZD</p>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold text-slate-900">{item.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-green-600 pt-2 border-t border-slate-100">
          <Shield size={14} />
          <span>Verified seller</span>
        </div>
      </div>
    </article>
  )
}
