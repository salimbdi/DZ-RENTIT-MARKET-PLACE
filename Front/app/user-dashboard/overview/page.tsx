"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, CalendarDays, Star, TrendingUp, Bell, User, PlusCircle, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import { itemAPI, reservationAPI } from "@/lib/api"
import { Item } from "@/types/item"
import { Reservation } from "@/types/reservation"
import { toast } from "sonner"

function OverviewContent({ items, reservations }: { items: Item[], reservations: Reservation[] }) {
  // Calculate stats based on items and reservations
  const activeListings = items.length;
  const pendingRequests = reservations.filter(r => r.status === 'pending').length;
  const avgRating = items.reduce((sum, item) => sum + item.ratingAverage, 0) / (items.length || 1);
  const totalEarnings = items.reduce((sum, item) => sum + (item.totalRentals * item.dailyPrice), 0);

  const stats = [
    { title: "Active Listings", value: activeListings.toString(), icon: Package, color: "text-blue-500" },
    { title: "Pending Requests", value: pendingRequests.toString(), icon: CalendarDays, color: "text-orange-500" },
    { title: "Average Rating", value: avgRating.toFixed(1), icon: Star, color: "text-yellow-500" },
    { title: "Total Earnings", value: `DZD ${totalEarnings.toLocaleString()}`, icon: TrendingUp, color: "text-green-500" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome back!</h1>
        <p className="text-muted-foreground">Here's what's happening with your rentals today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reservations.slice(0, 3).map((reservation, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg border bg-card">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <CalendarDays className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">New request for "{reservation.item?.title}"</p>
                    <p className="text-xs text-muted-foreground">From {reservation.renter?.firstName} {reservation.renter?.lastName} • 2 hours ago</p>
                  </div>
                  <div className="text-sm font-bold text-green-600">+DZD {reservation.totalPrice}</div>
                </div>
              ))}
              {reservations.length === 0 && (
                <p className="text-muted-foreground text-center py-4">No recent activity</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Rentals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {reservations
                .filter(r => r.status === 'approved')
                .slice(0, 2)
                .map((reservation, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-lg border bg-card">
                  <div className="h-10 w-10 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={reservation.item?.photos?.[0]?.url || "/placeholder.svg"}
                      alt={reservation.item?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{reservation.item?.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Starts in 3 days • {new Date(reservation.startDate).toLocaleDateString()} - {new Date(reservation.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge variant="secondary">Confirmed</Badge>
                </div>
              ))}
              {reservations.filter(r => r.status === 'approved').length === 0 && (
                <p className="text-muted-foreground text-center py-4">No upcoming rentals</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default function UserDashboardOverview() {
  const { user } = useAuth();

  const [items, setItems] = useState<Item[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch items and reservations
  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      try {
        // Fetch user's items
        const itemsResponse = await itemAPI.getMyItems();
        setItems(itemsResponse.data?.items || []);

        // Fetch user's reservations as owner (requests to them)
        const reservationsResponse = await reservationAPI.getMyReservationRequests();
        setReservations(reservationsResponse.data?.reservations || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <OverviewContent items={items} reservations={reservations} />
  );
}