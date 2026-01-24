"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ItemCard } from "@/components/item-card"
import { MarketplaceFilters } from "@/components/marketplace-filters"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { SlidersHorizontal, TrendingUp, Loader2, Package } from "lucide-react"
import { useState, useEffect } from "react"
import { itemAPI, categoryAPI, getUploadUrl } from "@/lib/api"
import { Item } from "@/types/item"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function MarketplacePage() {
  const [items, setItems] = useState<Item[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<any>({})
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [totalItems, setTotalItems] = useState(0)
  const { isAuthenticated } = useAuth()

  const fetchItems = async (currentFilters = filters) => {
    setLoading(true)
    try {
      const response = await itemAPI.getItems(currentFilters) as any
      if (response.success) {
        setItems(response.data?.items || [])
        setTotalItems(response.data?.total || response.data?.items?.length || 0)
      }
    } catch (error) {
      console.error("Failed to fetch items:", error)
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getFlatCategories() as any
      if (response.success) {
        setCategories(response.data?.categories || [])
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error)
    }
  }

  useEffect(() => {
    fetchItems()
    fetchCategories()
  }, [])

  const handleFilterChange = (newFilters: any) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    fetchItems(updatedFilters)
  }

  const handleCategoryClick = (categoryId: string | null) => {
    setSelectedCategory(categoryId)
    handleFilterChange({ categoryId: categoryId || undefined })
  }

  // Get top categories for badges (first 6)
  const topCategories = categories.slice(0, 6)

  return (
    <div className="min-h-screen flex flex-col bg-muted/5">
      {isAuthenticated ? <AuthenticatedHeader /> : <Header />}

      {/* Welcome banner for authenticated users */}
      <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <p className="text-sm font-medium">
              <span className="text-primary font-semibold">{totalItems} items</span> available for rent
            </p>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8 sticky top-24 h-fit">
            <MarketplaceFilters onFilterChange={handleFilterChange} />

            {/* Quick stats card for authenticated users */}
            <div className="bg-card border rounded-lg p-4 space-y-3">
              <h3 className="font-semibold text-sm">Your Activity</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saved items</span>
                  <span className="font-medium">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Active rentals</span>
                  <span className="font-medium">3</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Items listed</span>
                  <span className="font-medium">5</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Marketplace</h1>
                <p className="text-muted-foreground">Found {items.length} items available in Algiers</p>
              </div>
              <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </div>

            {/* Category badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant={selectedCategory === null ? "secondary" : "outline"}
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => handleCategoryClick(null)}
              >
                All
              </Badge>
              {topCategories.map((cat) => (
                <Badge 
                  key={cat.id}
                  variant={selectedCategory === cat.id ? "secondary" : "outline"} 
                  className="cursor-pointer hover:bg-muted transition-colors"
                  onClick={() => handleCategoryClick(cat.id)}
                >
                  {cat.name}
                </Badge>
              ))}
            </div>

            <div className="flex-1">
              {loading ? (
                <div className="flex justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((item) => (
                    <Link key={item.id} href={`/item/${item.id}`}>
                      <ItemCard
                        title={item.title}
                        price={item.dailyPrice.toString()}
                        image={getUploadUrl(item.photos?.[0]?.url)}
                        rating={item.ratingAverage || 0}
                        isPopular={item.totalRentals > 5}
                        userImage={getUploadUrl(item.owner?.profilePicture)}
                      />
                    </Link>
                  ))}
                  {items.length === 0 && (
                    <div className="col-span-full text-center py-20 bg-background rounded-xl border border-dashed">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium">No items found</h3>
                      <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
                      <Button asChild className="mt-4">
                        <Link href="/user-dashboard/add-item">List Your First Item</Link>
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
