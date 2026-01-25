"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, QrCode } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useAuth } from "@/context/AuthContext"
import { reservationAPI } from "@/lib/api"
import { Reservation } from "@/types/reservation"
import { toast } from "sonner"

import { QRScanner } from "@/components/qr-scanner"

function RentalsByMeTab() {
  const { user } = useAuth();
  const [rentals, setRentals] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showScanner, setShowScanner] = useState(false);
  const [scanProcessing, setScanProcessing] = useState(false);

  const fetchRentals = async () => {
    setLoading(true);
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

  useEffect(() => {
    if (user) {
      fetchRentals();
    }
  }, [user]);

  const handleScan = async (decodedText: string) => {
    try {
      setScanProcessing(true);
      setShowScanner(false);

      // Parse scanned data
      // Expecting JSON: { reservationId, ... }
      let reservationId = decodedText;
      try {
        const parsed = JSON.parse(decodedText);
        if (parsed.reservationId) {
          reservationId = parsed.reservationId;
        }
      } catch (e) {
        // Not JSON, assume scanned text IS the ID if valid UUID? 
        // Or just fail. The Owner QR code IS JSON.
        console.warn("Scanned text is not JSON, trying as ID:", decodedText);
      }

      // Check if this reservation belongs to an active rental
      const rental = rentals.find(r => r.id === reservationId);
      if (!rental) {
        toast.error("Scanned reservation not found in your active rentals.");
        return;
      }

      if (rental.status !== 'active' && rental.status !== 'approved') {
        toast.error(`Cannot return item with status: ${rental.status}`);
        return;
      }

      // Call API
      await reservationAPI.completeReservation(reservationId);
      toast.success("Return confirmed! Rental completed successfully.");

      // Refresh list
      fetchRentals();

    } catch (error: any) {
      console.error("Scan processing error:", error);
      toast.error(error?.response?.data?.message || "Failed to process return scan.");
    } finally {
      setScanProcessing(false);
    }
  };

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
      <Dialog open={showScanner} onOpenChange={setShowScanner}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Return QR Code</DialogTitle>
          </DialogHeader>
          <QRScanner onScan={handleScan} onClose={() => setShowScanner(false)} />
        </DialogContent>
      </Dialog>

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
                {rental.status === 'approved' && (
                  <p className="text-xs text-green-600 font-medium">
                    ✓ Your request was accepted by the owner
                  </p>
                )}
                {rental.status === 'pending' && (
                  <p className="text-xs text-blue-600 font-medium">
                    Waiting for owner approval
                  </p>
                )}

                {/* Scan to Return Button for Active/Approved Rentals */}
                {['active', 'approved'].includes(rental.status) && (
                  <Button
                    size="sm"
                    className="gap-2 bg-blue-600 hover:bg-blue-700"
                    onClick={() => setShowScanner(true)}
                  >
                    <QrCode className="h-4 w-4" />
                    Scan to Return
                  </Button>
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
      setRequests((response.data as any)?.reservations || []);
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

                {/* QR Code for approved/active/completed rentals - OWNER VIEW */}
                {(['approved', 'active', 'completed'].includes(request.status)) && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline" className="gap-2">
                        <QrCode className="h-4 w-4" />
                        Show QR Code
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle className="text-center text-xl">Booking Verification</DialogTitle>
                      </DialogHeader>
                      <div className="flex flex-col items-center gap-6 py-6">
                        <div className="p-4 bg-white rounded-xl shadow-sm border">
                          <img
                            src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
                              JSON.stringify({
                                reservationId: request.id,
                                itemTitle: request.item?.title,
                                renterName: `${request.renter?.firstName} ${request.renter?.lastName}`,
                                startDate: new Date(request.startDate).toLocaleDateString(),
                                endDate: new Date(request.endDate).toLocaleDateString(),
                                totalPrice: request.totalPrice,
                                status: request.status
                              })
                            )}`}
                            alt="Rental QR Code"
                            className="w-[200px] h-[200px]"
                          />
                        </div>

                        <div className="text-center space-y-2 w-full px-4">
                          <h3 className="font-bold text-lg">{request.item?.title}</h3>

                          <div className="grid grid-cols-2 gap-2 text-sm text-left bg-muted/30 p-4 rounded-lg mt-2">
                            <span className="text-muted-foreground">Renter:</span>
                            <span className="font-medium text-right">{request.renter?.firstName} {request.renter?.lastName}</span>

                            <span className="text-muted-foreground">Period:</span>
                            <span className="font-medium text-right">
                              {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                            </span>

                            <span className="text-muted-foreground">Total Price:</span>
                            <span className="font-medium text-right">{request.totalPrice} DZD</span>

                            <span className="text-muted-foreground">Status:</span>
                            <span className="font-medium text-right capitalize">{request.status.replace('_', ' ')}</span>
                          </div>

                          <p className="text-xs text-muted-foreground pt-2">
                            Scan this code to verify the booking details.
                          </p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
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
