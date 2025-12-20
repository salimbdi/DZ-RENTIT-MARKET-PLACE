"use client"

import type React from "react"

import { LayoutGrid, Smartphone, Sofa, Car, Home, Dumbbell, Tent } from "lucide-react"
import type { Category } from "../../types"
import styles from "../../styles/category-filter.module.css"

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
    <div className={styles.wrapper}>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className={`${styles.categoryBtn} ${selectedCategory === cat.id ? styles.active : ""}`}
          onClick={() => onSelect(cat.id)}
          aria-pressed={selectedCategory === cat.id}
        >
          <span className={styles.icon}>{iconMap[cat.icon] || <LayoutGrid className="w-4 h-4" />}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  )
}
