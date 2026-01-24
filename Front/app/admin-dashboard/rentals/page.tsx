import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Calendar } from "lucide-react"
import { Suspense } from "react"

function RentalsList() {
  const rentals = [
    {
      id: "#R-8934",
      item: "Professional Camera Sony A7",
      renter: "Ahmed Benali",
      owner: "Sarah Mokrani",
      startDate: "Jan 5, 2025",
      endDate: "Jan 10, 2025",
      price: "DZD 25,000",
      status: "active",
    },
    {
      id: "#R-8933",
      item: "Mountain Bike",
      renter: "Karim Mansouri",
      owner: "Mehdi Zerrouki",
      startDate: "Jan 3, 2025",
      endDate: "Jan 7, 2025",
      price: "DZD 14,000",
      status: "completed",
    },
    {
      id: "#R-8932",
      item: "Camping Kit Complete",
      renter: "Amina Bouzid",
      owner: "Fatima Hadj",
      startDate: "Jan 8, 2025",
      endDate: "Jan 12, 2025",
      price: "DZD 8,000",
      status: "upcoming",
    },
    {
      id: "#R-8931",
      item: "Electric Drill",
      renter: "Youssef Mokrani",
      owner: "Ahmed Benali",
      startDate: "Jan 2, 2025",
      endDate: "Jan 4, 2025",
      price: "DZD 2,400",
      status: "completed",
    },
    {
      id: "#R-8930",
      item: "Projector Epson 4K",
      renter: "Sarah Mokrani",
      owner: "Karim Mansouri",
      startDate: "Jan 4, 2025",
      endDate: "Jan 8, 2025",
      price: "DZD 20,000",
      status: "active",
    },
  ]

  return (
    <div className="space-y-4">
      {rentals.map((rental) => (
        <div key={rental.id} className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold">{rental.id}</span>
              <Badge
                variant={
                  rental.status === "active" ? "default" : rental.status === "upcoming" ? "secondary" : "outline"
                }
              >
                {rental.status}
              </Badge>
            </div>
            <p className="font-medium">{rental.item}</p>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">{rental.renter}</span> renting from{" "}
              <span className="font-medium">{rental.owner}</span>
            </p>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <span>
                {rental.startDate} → {rental.endDate}
              </span>
              <span className="font-semibold text-primary">{rental.price}</span>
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
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Rental Management</h1>
        <p className="text-muted-foreground">Monitor all platform rentals</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Rentals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15,847</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">1,289</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">432</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14,126</div>
          </CardContent>
        </Card>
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
          <Suspense fallback={null}>
            <RentalsList />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
