"use client"

import { Search, X } from "lucide-react"
import type { ChangeEvent } from "react"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({ value, onChange, placeholder = "Search for items, locations..." }: SearchBarProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleClear = () => {
    onChange("")
  }

  return (
    <div className="flex-1 min-w-[280px] relative flex items-center max-w-full md:max-w-none">
      <Search className="absolute left-4 text-gray-500 w-5 h-5 pointer-events-none" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        aria-label="Search"
        className="w-full px-11 py-3.5 rounded-[30px] border-2 border-gray-300 bg-gray-50 text-base transition-all duration-200 ease-in-out placeholder-gray-400 focus:outline-none focus:border-purple-700 focus:bg-white"
      />
      {value && (
        <button
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-4 bg-transparent border-none text-gray-500 cursor-pointer p-1 flex items-center justify-center transition-colors duration-200 hover:text-gray-800"
          type="button"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
