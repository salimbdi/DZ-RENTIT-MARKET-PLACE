"use client"

import type { Category, MarketplaceFilters } from "../../types"
import { Star } from "lucide-react"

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
    <aside className="bg-white rounded-lg p-6 shadow-md sticky top-[120px] h-fit max-w-xs md:max-w-full md:static">
      <div className="mb-6 pb-4 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Filters</h2>
        <p className="text-xs text-gray-500">Refine your search results</p>
      </div>

      {/* Category Filter */}
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Category</h3>
        <div className="flex flex-col gap-2.5">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex items-center gap-2.5 cursor-pointer text-gray-600 text-sm transition-colors hover:text-gray-900"
            >
              <input
                type="radio"
                name="category"
                value={category.id}
                checked={filters.category === category.id}
                onChange={(e) => onFilterChange({ category: e.target.value })}
                className="hidden"
              />
              <span
                className={`
                  w-4.5 h-4.5 rounded-full border-2 border-gray-300 bg-white relative flex-shrink-0
                  ${filters.category === category.id ? "border-[#A303A0]" : ""}
                `}
              >
                {filters.category === category.id && (
                  <span className="block w-2 h-2 bg-[#A303A0] rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                )}
              </span>
              <span className="flex items-center gap-1">{category.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Availability</h3>
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-xs text-gray-500">
            <span>Start Date</span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFilterChange({ startDate: e.target.value })}
              className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-gray-900 text-sm transition-colors focus:outline-none focus:border-[#A303A0] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs text-gray-500">
            <span>End Date</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFilterChange({ endDate: e.target.value })}
              className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-gray-900 text-sm transition-colors focus:outline-none focus:border-[#A303A0] focus:bg-white"
            />
          </label>
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Price Range</h3>
        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1.5 text-xs text-gray-500">
            <span>Minimum</span>
            <input
              type="number"
              min={0}
              value={filters.minPrice}
              onChange={(e) => onFilterChange({ minPrice: Number(e.target.value) || 0 })}
              placeholder="0"
              className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-gray-900 text-sm placeholder-gray-400 transition-colors focus:outline-none focus:border-[#A303A0] focus:bg-white"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs text-gray-500">
            <span>Maximum</span>
            <input
              type="number"
              min={0}
              value={filters.maxPrice}
              onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) || 200 })}
              placeholder="200"
              className="bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-gray-900 text-sm placeholder-gray-400 transition-colors focus:outline-none focus:border-[#A303A0] focus:bg-white"
            />
          </label>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          DZD {filters.minPrice} - DZD {filters.maxPrice} per day
        </p>
      </div>

      {/* Location */}
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Location</h3>
        <input
          type="text"
          value={filters.location}
          onChange={(e) => onFilterChange({ location: e.target.value })}
          placeholder="e.g., Algiers, Oran"
          className="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-gray-900 text-sm placeholder-gray-400 transition-colors focus:outline-none focus:border-[#A303A0] focus:bg-white"
        />
      </div>

      {/* Minimum Rating */}
      <div className="mb-6 last:mb-0">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Minimum Rating</h3>
        <div className="flex flex-col gap-2.5">
          {ratingOptions.map((option) => {
            const isChecked = filters.minRating === option.value
            return (
              <label
                key={option.label}
                className="flex items-center gap-2.5 cursor-pointer text-gray-600 text-sm transition-colors hover:text-gray-900"
              >
                <input
                  type="radio"
                  name="rating"
                  value={option.value ?? ""}
                  checked={isChecked}
                  onChange={() => onFilterChange({ minRating: option.value })}
                  className="hidden"
                />
                <span
                  className={`
                    w-4.5 h-4.5 rounded-full border-2 border-gray-300 bg-white relative flex-shrink-0
                    ${isChecked ? "border-[#A303A0]" : ""}
                  `}
                >
                  {isChecked && (
                    <span className="block w-2 h-2 bg-[#A303A0] rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                  )}
                </span>
                <span className="flex items-center gap-1">
                  {option.value !== null ? (
                    <>
                      {option.label} <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" /> &nbsp;&up;
                    </>
                  ) : (
                    option.label
                  )}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
