"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { ChevronDown, Search, Loader2 } from "lucide-react"
import { categoryAPI } from "@/lib/api"

interface MarketplaceFiltersProps {
  onFilterChange: (filters: any) => void;
}

export function MarketplaceFilters({ onFilterChange }: MarketplaceFiltersProps) {
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [priceRange, setPriceRange] = useState([0, 20000])

  // Debounce filter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      onFilterChange({
        search,
        minPrice: priceRange[0],
        maxPrice: priceRange[1]
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [search, priceRange]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryAPI.getCategories() as any
        if (response.success) {
          setCategories(response.data?.categories || [])
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <h3 className="font-bold text-lg">Search</h3>
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="What are you looking for?" 
            className="pl-9 h-11" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Categories</h3>
        <div className="space-y-2">
          {loading ? (
            <div className="flex justify-center py-4">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <>
              <div 
                className="flex items-center justify-between group cursor-pointer py-1"
                onClick={() => onFilterChange({ categoryId: '' })}
              >
                <span className="text-sm font-medium group-hover:text-primary transition-colors">All Categories</span>
              </div>
              {categories.map((cat) => (
                <div key={cat.id} className="space-y-1">
                  <div 
                    className="flex items-center justify-between group cursor-pointer py-1"
                    onClick={() => onFilterChange({ categoryId: cat.id })}
                  >
                    <span className="text-sm font-medium group-hover:text-primary transition-colors">{cat.name}</span>
                    {cat.children?.length > 0 && <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary" />}
                  </div>
                  {cat.children?.map((child: any) => (
                    <div 
                      key={child.id} 
                      className="flex items-center justify-between group cursor-pointer py-1 pl-4 border-l ml-1 hover:border-primary transition-colors"
                      onClick={() => onFilterChange({ categoryId: child.id })}
                    >
                      <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">{child.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Price Range (DZD)</h3>
        <div className="pt-4">
          <Slider 
            value={priceRange} 
            onValueChange={setPriceRange}
            max={50000} 
            step={500} 
          />
          <div className="flex justify-between mt-4">
            <div className="w-24">
              <Label className="text-[10px] text-muted-foreground uppercase">Min</Label>
              <Input 
                placeholder="0" 
                className="h-8" 
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
              />
            </div>
            <div className="w-24 text-right">
              <Label className="text-[10px] text-muted-foreground uppercase">Max</Label>
              <Input 
                placeholder="10000" 
                className="h-8" 
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 0])}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Availability</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="available-now" />
            <Label htmlFor="available-now" className="text-sm font-medium leading-none cursor-pointer">
              Available now
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="weekends" />
            <Label htmlFor="weekends" className="text-sm font-medium leading-none cursor-pointer">
              Weekends only
            </Label>
          </div>
        </div>
      </div>

      <Button className="w-full bg-primary hover:bg-primary/90 rounded-full h-11">Apply Filters</Button>
    </div>
  )
}
