"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Calendar, Loader2 } from "lucide-react"
import { Suspense, useEffect, useState } from "react"
import { adminAPI } from "@/lib/api"
import { toast } from "sonner"

function RentalsList() {
  const [rentals, setRentals] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const response = await adminAPI.getAllRentals() as any
        if (response.success) {
          setRentals(response.data?.rentals || [])
        }
      } catch (error) {
        console.error("Failed to fetch rentals:", error)
        toast.error("Failed to load rental data")
      } finally {
        setLoading(false)
      }
    }
    fetchRentals()
  }, [])

  if (loading) {
    return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
  }

  if (rentals.length === 0) {
    return <div className="text-center p-8 text-muted-foreground">No rentals found</div>
  }

  return (
    <div className="space-y-4">
      {rentals.map((rental) => (
        <div key={rental.id} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-xs text-muted-foreground font-mono">#{rental.id.slice(0, 8)}</span>
              <Badge
                variant={
                  rental.status === "active" || rental.status === "approved" ? "default" :
                    rental.status === "pending" || rental.status === "upcoming" ? "secondary" :
                      rental.status === "completed" ? "outline" : "destructive"
                }
                className={rental.status === "completed" ? "bg-green-100 text-green-800 border-green-200" : ""}
              >
                {rental.status}
              </Badge>
            </div>
            <p className="font-medium">{rental.item?.title || "Unknown Item"}</p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">{rental.renter?.firstName} {rental.renter?.lastName}</span> renting from{" "}
              <span className="font-medium">{rental.owner?.firstName} {rental.owner?.lastName}</span>
            </p>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <span>
                {new Date(rental.startDate).toLocaleDateString()} → {new Date(rental.endDate).toLocaleDateString()}
              </span>
              <span className="font-semibold text-primary">DZD {rental.totalPrice}</span>
              {rental.completedAt && (
                <span className="text-xs text-green-600 flex items-center">
                  Completed: {new Date(rental.completedAt).toLocaleString()}
                </span>
              )}
            </div>
          </div>
          <Button variant="outline" size="sm">
            View Details
          </Button>
        </div>
      ))}
    </div>
  )
}

export default function RentalsPage() {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    upcoming: 0,
    completed: 0
  })

  // In a real app, fetch stats from API. For now, we can calculate from list or mock if endpoint missing.
  // Assuming getAllRentals returns list, we can compute simple stats if the list isn't paginated too large just for basic view.
  // Ideal solution: adminAPI.getStats()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rental Management</h1>
        <p className="text-muted-foreground">Monitor all platform rentals</p>
      </div>

      {/* Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search rentals by ID, item, user..." className="pl-9" />
            </div>
            <Button variant="outline">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Rentals List */}
      <Card>
        <CardHeader>
          <CardTitle>All Rentals</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div>Loading...</div>}>
            <RentalsList />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
