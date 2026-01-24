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

function MyRequestsContent() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const response = await reservationAPI.getMyReservationRequests();
      setRequests(response.data?.reservations || []);
    } catch (error) {
      console.error('Error fetching requests:', error);
      toast.error('Failed to load reservation requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchRequests();
    }
  }, [user]);

  const handleApprove = async (id: string) => {
    try {
      await reservationAPI.approveReservation(id);
      toast.success('Reservation approved! Status updated to Pending Payment.');
      fetchRequests();
    } catch (error) {
      console.error('Error approving reservation:', error);
      toast.error('Failed to approve reservation');
    }
  };

  const handleReject = async (id: string) => {
    try {
      await reservationAPI.rejectReservation(id);
      toast.success('Reservation rejected');
      fetchRequests();
    } catch (error) {
      console.error('Error rejecting reservation:', error);
      toast.error('Failed to reject reservation');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Rental Requests</h1>
          <p className="text-muted-foreground">Manage incoming requests for your items</p>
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
        <h1 className="text-3xl font-bold">Rental Requests</h1>
        <p className="text-muted-foreground">Manage incoming requests for your items</p>
      </div>

      {requests.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No incoming requests yet</p>
      ) : (
        <div className="space-y-4">
          {requests.map((request) => (
            <Card key={request.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="h-16 w-16 rounded-lg overflow-hidden shrink-0 border">
                        <img
                          src={request.item?.photos?.[0]?.url || "/placeholder.svg"}
                          alt={request.item?.title}
                          className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg">{request.item?.title}</h3>
                      <p className="text-sm text-muted-foreground">Requested by {request.renter?.firstName} {request.renter?.lastName}</p>
                      <p className="text-sm">
                        {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex items-center gap-2">
                        <Badge variant={
                          request.status === 'pending' ? 'outline' :
                          request.status === 'pending_payment' ? 'secondary' :
                          request.status === 'approved' ? 'default' : 'destructive'
                        }>
                          {request.status.replace('_', ' ')}
                        </Badge>
                        <p className="font-bold text-lg">DZD {request.totalPrice}</p>
                    </div>

                    {request.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="bg-transparent text-destructive border-destructive hover:bg-destructive/10" onClick={() => handleReject(request.id)}>
                          Reject
                        </Button>
                        <Button size="sm" onClick={() => handleApprove(request.id)}>
                          Approve
                        </Button>
                      </div>
                    )}

                    {request.status === 'pending_payment' && (
                      <p className="text-xs text-orange-600 font-medium">Awaiting payment from renter</p>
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

export default function UserDashboardRentalsToMe() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Rental Requests</h1>
          <p className="text-muted-foreground">Please log in to view your rental requests</p>
        </div>
      </div>
    );
  }

  return (
    <MyRequestsContent />
  );
}