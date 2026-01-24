"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Package, CalendarDays, Star, TrendingUp, Bell, User, PlusCircle, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import { itemAPI, reservationAPI } from "@/lib/api"
import { Item } from "@/types/item"
import { Reservation } from "@/types/reservation"
import { toast } from "sonner"

function MyRentalsContent() {
  const { user } = useAuth();

  const [rentals, setRentals] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const response = await reservationAPI.getMyReservations();
        setRentals((response.data as any)?.reservations || []);
      } catch (error) {
        console.error('Error fetching rentals:', error);
        toast.error('Failed to load rentals');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchRentals();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Rentals</h1>
          <p className="text-muted-foreground">Track items you've rented from others</p>
        </div>
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Rentals</h1>
        <p className="text-muted-foreground">Track items you've rented from others</p>
      </div>

      {rentals.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No rentals found</p>
      ) : (
        <div className="space-y-4">
          {rentals.map((rental) => (
            <Card key={rental.id}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="font-semibold text-lg">{rental.item?.title}</h3>
                    <p className="text-sm text-muted-foreground">Owned by {rental.owner?.firstName} {rental.owner?.lastName}</p>
                    <p className="text-sm">
                      {new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge variant={
                      rental.status === 'pending' ? 'outline' :
                      rental.status === 'pending_payment' ? 'secondary' :
                      rental.status === 'approved' ? 'default' : 'destructive'
                    }>
                      {rental.status.replace('_', ' ')}
                    </Badge>
                    <p className="font-bold text-lg">DZD {rental.totalPrice}</p>
                    {rental.status === 'pending_payment' && (
                      <p className="text-xs text-orange-600 font-medium animate-pulse">Action required: Arrange payment</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default function UserDashboardRentalsByMe() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">My Rentals</h1>
          <p className="text-muted-foreground">Please log in to view your rentals</p>
        </div>
      </div>
    );
  }

  return (
    <MyRentalsContent />
  );
}