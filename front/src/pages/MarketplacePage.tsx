"use client"

import { useState, useMemo } from "react"
import { useAuth } from "../contexts/AuthContext"
import Header from "../components/Header"
import Footer from "../components/Footer"
import ProductCard from "../components/ui/ProductCard"
import FilterSidebar from "../components/ui/FilterSidebar"
import { allItems, categories } from "../data/items"
import type { Item, SortOption, MarketplaceFilters } from "../types"
import { Search, ChevronDown, ArrowLeft, Loader, ArrowRight } from "lucide-react"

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
  const [isLoading, setIsLoading] = useState(false)
  const { isAuthenticated } = useAuth()

  const handleFilterChange = (newFilters: Partial<MarketplaceFilters>) => {
    setIsLoading(true)
    setTimeout(() => {
      setFilters((prev) => ({ ...prev, ...newFilters }))
      setIsLoading(false)
    }, 300)
  }

  const filteredItems = useMemo(() => {
    let items = [...allItems]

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

    if (filters.category !== "all") {
      items = items.filter((item) => item.category === filters.category)
    }

    items = items.filter((item) => item.price >= filters.minPrice && item.price <= filters.maxPrice)

    if (filters.location.trim()) {
      const loc = filters.location.toLowerCase()
      items = items.filter((item) => item.location.toLowerCase().includes(loc))
    }

    if (filters.minRating !== null) {
      items = items.filter((item) => item.rating >= filters.minRating!)
    }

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
    <div className="min-h-screen bg-slate-50">
      <Header onNavigate={onNavigate} variant="solid" />

      <div className="bg-white border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => (window.location.href = "/")}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200"
            >
              <ArrowLeft size={20} />
              Back to Home
            </button>
            {isAuthenticated && (
              <button
                onClick={() => (window.location.href = "/dashboard")}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors duration-200"
              >
                Dashboard
                <ArrowRight size={20} />

              </button>
            )}
          </div>
        </div>
      </div>

      <main className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 items-start">
          {/* Sidebar */}
          <div className="md:sticky md:top-24">
            <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />
          </div>

          {/* Main content */}
          <div className="flex flex-col gap-6">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Browse Items</h1>
                <p className="text-base text-slate-600">{filteredItems.length} items available for rent</p>
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-white p-4 rounded-lg border border-slate-200">
                <div className="relative flex-1 w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search items by name or category..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg py-2.5 px-4 pl-10 text-slate-900 text-base 
                               placeholder-slate-400 transition-all duration-200
                               focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                  />
                </div>

                <div className="relative min-w-[180px]">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full appearance-none bg-white border border-slate-300 rounded-lg py-2.5 px-4 pr-10 
                               text-slate-900 text-sm cursor-pointer transition-all duration-200
                               focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                  >
                    <option value="relevant">Most Relevant</option>
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                </div>
              </div>
            </div>

            {/* Items Grid */}
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader size={32} className="text-slate-400 animate-spin" />
              </div>
            ) : filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={handleItemClick} onFavorite={handleFavorite} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-xl border-2 border-dashed border-slate-300">
                <Search className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">No items found</h3>
                <p className="text-slate-600 mb-6 max-w-sm mx-auto">
                  Try adjusting your search or filter criteria to find what you're looking for
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setFilters(defaultFilters)
                  }}
                  className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
