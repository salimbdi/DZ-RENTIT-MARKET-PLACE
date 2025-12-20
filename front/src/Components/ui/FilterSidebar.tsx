"use client"

import type { Category, MarketplaceFilters } from "../../types"
import { Star } from "lucide-react"
import styles from "../../styles/filter-sidebar.module.css"

interface FilterSidebarProps {
  categories: Category[]
  filters: MarketplaceFilters
  onFilterChange: (filters: Partial<MarketplaceFilters>) => void
}

const ratingOptions = [
  { value: null, label: "All ratings" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 4.5, label: "4.5" },
]

export default function FilterSidebar({ categories, filters, onFilterChange }: FilterSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filters</h2>
        <p className={styles.subtitle}>Refine your search results</p>
      </div>

      {/* Category Filter */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Category</h3>
        <div className={styles.radioGroup}>
          {categories.map((category) => (
            <label key={category.id} className={styles.radioLabel}>
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={filters.category === category.id}
                onChange={(e) => onFilterChange({ category: e.target.value })}
                className={styles.radioInput}
              />
              <span className={styles.radioCustom} />
              <span className={styles.radioText}>{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Availability</h3>
        <div className={styles.dateGroup}>
          <label className={styles.dateLabel}>
            <span className={styles.dateLabelText}>Start Date</span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFilterChange({ startDate: e.target.value })}
              className={styles.dateInput}
            />
          </label>
          <label className={styles.dateLabel}>
            <span className={styles.dateLabelText}>End Date</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFilterChange({ endDate: e.target.value })}
              className={styles.dateInput}
            />
          </label>
        </div>
      </div>

      {/* Price Range */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Price Range</h3>
        <div className={styles.priceGroup}>
          <label className={styles.priceLabel}>
            <span className={styles.priceLabelText}>Minimum</span>
            <input
              type="number"
              min="0"
              value={filters.minPrice}
              onChange={(e) => onFilterChange({ minPrice: Number(e.target.value) || 0 })}
              className={styles.priceInput}
              placeholder="0"
            />
          </label>
          <label className={styles.priceLabel}>
            <span className={styles.priceLabelText}>Maximum</span>
            <input
              type="number"
              min="0"
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) || 200 })}
              className={styles.priceInput}
              placeholder="200"
            />
          </label>
        </div>
        <p className={styles.priceHint}>
          ${filters.minPrice} - ${filters.maxPrice} per day
        </p>
      </div>

      {/* Location */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Location</h3>
        <input
          type="text"
          value={filters.location}
          onChange={(e) => onFilterChange({ location: e.target.value })}
          className={styles.locationInput}
          placeholder="e.g., Algiers, Oran"
        />
      </div>

      {/* Minimum Rating */}
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Minimum Rating</h3>
        <div className={styles.radioGroup}>
          {ratingOptions.map((option) => (
            <label key={option.label} className={styles.radioLabel}>
              <input
                type="radio"
                name="rating"
                value={option.value ?? ""}
                checked={filters.minRating === option.value}
                onChange={() => onFilterChange({ minRating: option.value })}
                className={styles.radioInput}
              />
              <span className={styles.radioCustom} />
              <span className={styles.radioText}>
                {option.value !== null ? (
                  <>
                    {option.label} <Star className={styles.starIcon} /> {"& up"}
                  </>
                ) : (
                  option.label
                )}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
