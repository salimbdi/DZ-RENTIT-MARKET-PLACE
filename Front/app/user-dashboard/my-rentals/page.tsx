"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/context/AuthContext"
import { reservationAPI } from "@/lib/api"
import { Reservation } from "@/types/reservation"
import { toast } from "sonner"

function RentalsByMeTab() {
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
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (rentals.length === 0) {
    return <p className="text-muted-foreground text-center py-8">No rentals found. Start browsing the marketplace!</p>;
  }

  return (
    <div className="space-y-4">
      {rentals.map((rental) => (
        <Card key={rental.id}>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex gap-4">
                <div className="h-16 w-16 rounded-lg overflow-hidden shrink-0 border">
                  <img
                    src={rental.item?.photos?.[0]?.url || "/placeholder.svg"}
                    alt={rental.item?.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">{rental.item?.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Owned by {rental.owner?.firstName} {rental.owner?.lastName}
                  </p>
                  <p className="text-sm">
                    {new Date(rental.startDate).toLocaleDateString()} - {new Date(rental.endDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant={
                    rental.status === 'pending' ? 'outline' :
                    rental.status === 'pending_payment' ? 'secondary' :
                    rental.status === 'approved' || rental.status === 'active' ? 'default' :
                    rental.status === 'completed' ? 'default' : 'destructive'
                  }>
                    {rental.status.replace('_', ' ')}
                  </Badge>
                  <p className="font-bold text-lg">DZD {rental.totalPrice}</p>
                </div>
                {rental.status === 'pending_payment' && (
                  <p className="text-xs text-orange-600 font-medium animate-pulse">
                    Action required: Arrange payment with owner
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RequestsForMyItemsTab() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const response = await reservationAPI.getMyReservationRequests();
      setRequests(response.data as Reservation[]);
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
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (requests.length === 0) {
    return <p className="text-muted-foreground text-center py-8">No incoming requests yet. List an item to start receiving requests!</p>;
  }

  return (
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
                  <p className="text-sm text-muted-foreground">
                    Requested by {request.renter?.firstName} {request.renter?.lastName}
                  </p>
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
                    request.status === 'approved' || request.status === 'active' ? 'default' :
                    request.status === 'completed' ? 'default' : 'destructive'
                  }>
                    {request.status.replace('_', ' ')}
                  </Badge>
                  <p className="font-bold text-lg">DZD {request.totalPrice}</p>
                </div>

                {request.status === 'pending' && (
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="bg-transparent text-destructive border-destructive hover:bg-destructive/10" 
                      onClick={() => handleReject(request.id)}
                    >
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
  );
}

export default function MyRentalsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Rentals</h1>
        <p className="text-muted-foreground">Manage your rental activities</p>
      </div>

      <Tabs defaultValue="rented-by-me" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="rented-by-me">Items I Rented</TabsTrigger>
          <TabsTrigger value="requests">Incoming Requests</TabsTrigger>
        </TabsList>
        
        <TabsContent value="rented-by-me">
          <RentalsByMeTab />
        </TabsContent>
        
        <TabsContent value="requests">
          <RequestsForMyItemsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
