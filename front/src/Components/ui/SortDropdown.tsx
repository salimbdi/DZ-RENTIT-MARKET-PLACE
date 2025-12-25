"use client"

import type { ChangeEvent } from "react"
import type { SortOption } from "../../types"

interface SortDropdownProps {
  value: SortOption
  onChange: (value: SortOption) => void
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
]

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as SortOption)
  }

  return (
    <div className="flex items-center gap-2.5 md:gap-2.5 w-full md:w-auto justify-between md:justify-start">
      <label htmlFor="sort-select" className="text-sm text-gray-500 whitespace-nowrap">
        Sort by:
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={handleChange}
        className="px-4 py-3 rounded-[25px] border-2 border-gray-300 text-sm font-medium text-gray-800 bg-white appearance-none cursor-pointer
                   bg-[url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23666%22 stroke-width=%222%22%3E%3Cpath d=%22m6 9 6 6 6-6%22/%3E%3C/svg%3E')] 
                   bg-no-repeat bg-[right_14px_center] 
                   focus:outline-none focus:border-purple-700
                   "
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
