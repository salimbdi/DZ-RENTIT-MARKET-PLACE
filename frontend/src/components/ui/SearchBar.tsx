"use client"

import { Search, X } from "lucide-react"
import type { ChangeEvent } from "react"
import styles from "../../styles/search-bar.module.css"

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
    <div className={styles.searchBar}>
      <Search className={styles.searchIcon} />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className={styles.input}
        aria-label="Search"
      />
      {value && (
        <button className={styles.clearBtn} onClick={handleClear} aria-label="Clear search">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}
