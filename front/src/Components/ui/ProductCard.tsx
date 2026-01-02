"use client"

import type React from "react"
import { Heart, Star, MapPin } from "lucide-react"
import type { Item } from "../../types"

interface ProductCardProps {
  item: Item
  onSelect?: (item: Item) => void
  onFavorite?: (item: Item) => void
}

export default function ProductCard({ item, onSelect, onFavorite }: ProductCardProps) {
  const handleClick = () => {
    onSelect?.(item)
  }

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onFavorite?.(item)
  }

  const cityName = item.location.split(",")[0].trim()

  return (
    <article
      className="bg-white rounded-xl overflow-hidden shadow-md cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg"
      onClick={handleClick}
    >
      <div className="relative h-44 bg-gray-100 overflow-hidden">
        <img
          src={
            item.image ||
            `/placeholder.svg?height=220&width=300&query=${encodeURIComponent(item.title)}`
          }
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/placeholder.svg';
          }}
          loading="lazy"
        />
        <button
          onClick={handleFavoriteClick}
          aria-label="Add to favorites"
          className="absolute top-3 right-3 w-9 h-9 bg-white bg-opacity-95 rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:scale-110 transition-all duration-200"
        >
          <Heart className="w-5 h-5" />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white bg-opacity-95 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium">
          <MapPin className="w-3 h-3" />
          <span>{cityName}</span>
        </div>
      </div>
      <div className="p-4">
        <h3
          className="text-sm font-semibold text-gray-900 mb-1 leading-tight truncate"
          title={item.title}
        >
          {item.title}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{item.location}</p>
        <div className="flex justify-between items-center">
          <p className="flex items-baseline gap-0.5 text-orange-500 font-bold">
            <span className="text-lg">${item.price}</span>
            <span className="text-xs font-medium">/day</span>
          </p>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <Star className="w-4 h-4 text-yellow-400" />
            <span>{item.rating}</span>
          </div>
        </div>
      </div>
    </article>
  )
}
