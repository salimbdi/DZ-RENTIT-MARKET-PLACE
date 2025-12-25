"use client"

import type React from "react"

import { LayoutGrid, Smartphone, Sofa, Car, Home, Dumbbell, Tent } from "lucide-react"
import type { Category } from "../../types"

interface CategoryFilterProps {
  categories: Category[]
  selectedCategory: string
  onSelect: (categoryId: string) => void
}

const iconMap: Record<string, React.ReactNode> = {
  grid: <LayoutGrid className="w-4 h-4" />,
  smartphone: <Smartphone className="w-4 h-4" />,
  sofa: <Sofa className="w-4 h-4" />,
  car: <Car className="w-4 h-4" />,
  home: <Home className="w-4 h-4" />,
  dumbbell: <Dumbbell className="w-4 h-4" />,
  tent: <Tent className="w-4 h-4" />,
}

export default function CategoryFilter({ categories, selectedCategory, onSelect }: CategoryFilterProps) {
  return (
    <div
      className="
        flex gap-2.5 flex-wrap
        mt-5 pt-5 border-t border-gray-200
        overflow-x-auto md:overflow-visible
        md:flex-wrap md:pt-5 md:mt-5
        px-4 md:px-0
      "
    >
      {categories.map((cat) => {
        const isActive = selectedCategory === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.id)}
            aria-pressed={isActive}
            className={`
              flex items-center gap-2.5
              px-4 py-2.5
              rounded-full
              border-2
              text-sm font-medium
              cursor-pointer
              transition-all duration-200 ease-in-out
              ${
                isActive
                  ? "bg-purple-700 border-purple-700 text-white hover:bg-purple-800"
                  : "bg-white border-gray-300 text-gray-600 hover:border-purple-700 hover:text-purple-700"
              }
              flex-shrink-0
            `}
          >
            <span className="flex items-center justify-center">
              {iconMap[cat.icon] || <LayoutGrid className="w-4 h-4" />}
            </span>
            <span>{cat.label}</span>
          </button>
        )
      })}
    </div>
  )
}
