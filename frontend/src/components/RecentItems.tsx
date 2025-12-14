"use client"

import ProductCard from "./ui/ProductCard"
import { allItems } from "../data/items"
import type { Item } from "../types"
import styles from "../styles/recent-items.module.css"

interface RecentItemsProps {
  onItemSelect?: (item: Item) => void
}

export default function RecentItems({ onItemSelect }: RecentItemsProps) {
  // Get first 3 items as "recent" items
  const recentItems = allItems.slice(0, 3)

  const handleItemClick = (item: Item) => {
    onItemSelect?.(item)
  }

  const handleFavorite = (item: Item) => {
    console.log("Favorited:", item.title)
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Recently active items</h2>

        <div className={styles.grid}>
          {recentItems.map((item) => (
            <ProductCard key={item.id} item={item} onSelect={handleItemClick} onFavorite={handleFavorite} />
          ))}
        </div>
      </div>
    </section>
  )
}
