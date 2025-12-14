"use client"

import type React from "react"
import { Heart, Star, MapPin } from "lucide-react"
import type { Item } from "../../types"
import styles from "../../styles/product-card.module.css"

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
    <article className={styles.card} onClick={handleClick}>
      <div className={styles.imageWrapper}>
        <img
          src={item.image || `/placeholder.svg?height=220&width=300&query=${encodeURIComponent(item.title)}`}
          alt={item.title}
          className={styles.image}
        />
        <button className={styles.favoriteBtn} onClick={handleFavoriteClick} aria-label="Add to favorites">
          <Heart className="w-5 h-5" />
        </button>
        <div className={styles.locationBadge}>
          <MapPin className="w-3 h-3" />
          <span>{cityName}</span>
        </div>
      </div>
      <div className={styles.details}>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.location}>{item.location}</p>
        <div className={styles.footer}>
          <p className={styles.price}>
            <span className={styles.priceValue}>${item.price}</span>
            <span className={styles.priceUnit}>/day</span>
          </p>
          <div className={styles.rating}>
            <Star className={styles.starIcon} />
            <span>{item.rating}</span>
          </div>
        </div>
      </div>
    </article>
  )
}
