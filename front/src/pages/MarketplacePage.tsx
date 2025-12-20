"use client"

import { useState, useMemo } from "react"
import Header from "../Components/Header"
import Footer from "../Components/Footer"
import ProductCard from "../Components/ui/ProductCard"
import FilterSidebar from "../Components/ui/FilterSidebar"
import { allItems, categories } from "../data/items"
import type { Item, SortOption, MarketplaceFilters } from "../types"
import styles from "../styles/marketplace.module.css"
import { Search, ChevronDown } from "lucide-react"

interface MarketplacePageProps {
  onNavigate: (page: string) => void
  onItemSelect: (item: Item) => void
}

const defaultFilters: MarketplaceFilters = {
  category: "all",
  minPrice: 0,
  maxPrice: 200,
  location: "",
  minRating: null,
  startDate: "",
  endDate: "",
}

export default function MarketplacePage({ onNavigate, onItemSelect }: MarketplacePageProps) {
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [sortBy, setSortBy] = useState<SortOption>("relevant")
  const [filters, setFilters] = useState<MarketplaceFilters>(defaultFilters)

  const handleFilterChange = (newFilters: Partial<MarketplaceFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }

  const filteredItems = useMemo(() => {
    let items = [...allItems]

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      items = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query),
      )
    }

    // Filter by category
    if (filters.category !== "all") {
      items = items.filter((item) => item.category === filters.category)
    }

    // Filter by price range
    items = items.filter((item) => item.price >= filters.minPrice && item.price <= filters.maxPrice)

    // Filter by location
    if (filters.location.trim()) {
      const loc = filters.location.toLowerCase()
      items = items.filter((item) => item.location.toLowerCase().includes(loc))
    }

    // Filter by minimum rating
    if (filters.minRating !== null) {
      items = items.filter((item) => item.rating >= filters.minRating!)
    }

    // Sort items
    switch (sortBy) {
      case "price-low":
        items.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        items.sort((a, b) => b.price - a.price)
        break
      case "rating":
        items.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        items.sort((a, b) => b.id - a.id)
        break
      default:
        // relevant - keep original order
        break
    }

    return items
  }, [searchQuery, filters, sortBy])

  const handleItemClick = (item: Item) => {
    onItemSelect(item)
  }

  const handleFavorite = (item: Item) => {
    console.log("Favorited:", item.title)
  }

  return (
    <div className={styles.page}>
      <Header onNavigate={onNavigate} variant="solid" />

      <main className={styles.main}>
        <div className={styles.layout}>
          {/* Left Sidebar */}
          <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />

          {/* Right Content */}
          <div className={styles.content}>
            {/* Header */}
            <div className={styles.contentHeader}>
              <div className={styles.titleSection}>
                <h1 className={styles.pageTitle}>All Items</h1>
                <p className={styles.itemCount}>{filteredItems.length} items available</p>
              </div>
              <div className={styles.sortSection}>
                <span className={styles.sortLabel}>Sort by:</span>
                <div className={styles.sortDropdown}>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className={styles.sortSelect}
                  >
                    <option value="relevant">Most Relevant</option>
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className={styles.sortIcon} />
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className={styles.searchWrapper}>
              <Search className={styles.searchIcon} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items by title or description..."
                className={styles.searchInput}
              />
            </div>

            {/* Items Grid */}
            {filteredItems.length > 0 ? (
              <div className={styles.itemsGrid}>
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={handleItemClick} onFavorite={handleFavorite} />
                ))}
              </div>
            ) : (
              <div className={styles.noResults}>
                <Search className={styles.noResultsIcon} />
                <h3>No items found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
