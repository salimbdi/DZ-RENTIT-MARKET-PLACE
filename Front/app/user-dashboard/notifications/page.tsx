"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Bell, Check, X, Loader2, Calendar, Package, MessageSquare, Star, AlertCircle } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"
import { notificationAPI, reservationAPI } from "@/lib/api"
import { toast } from "sonner"
import Link from "next/link"

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  relatedEntityType?: string;
  relatedEntityId?: string;
}

function NotificationsContent() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchNotifications = async () => {
    try {
      const response = await notificationAPI.getNotifications();
      setNotifications(response.data || []);
    } catch (error) {
      console.error('Error fetching notifications:', error);
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      await notificationAPI.markAsRead(id);
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleApproveReservation = async (reservationId: string, notificationId: string) => {
    setActionLoading(notificationId);
    try {
      await reservationAPI.approveReservation(reservationId);
      toast.success('Reservation approved successfully!');
      await handleMarkAsRead(notificationId);
      fetchNotifications();
    } catch (error: any) {
      console.error('Error approving reservation:', error);
      toast.error(error?.response?.data?.message || 'Failed to approve reservation');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRejectReservation = async (reservationId: string, notificationId: string) => {
    setActionLoading(notificationId);
    try {
      await reservationAPI.rejectReservation(reservationId);
      toast.success('Reservation rejected');
      await handleMarkAsRead(notificationId);
      fetchNotifications();
    } catch (error: any) {
      console.error('Error rejecting reservation:', error);
      toast.error(error?.response?.data?.message || 'Failed to reject reservation');
    } finally {
      setActionLoading(null);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reservation_request':
        return <Calendar className="h-5 w-5 text-blue-500" />;
      case 'reservation_approved':
        return <Check className="h-5 w-5 text-green-500" />;
      case 'reservation_rejected':
        return <X className="h-5 w-5 text-red-500" />;
      case 'reservation_cancelled':
        return <AlertCircle className="h-5 w-5 text-orange-500" />;
      case 'message':
        return <MessageSquare className="h-5 w-5 text-purple-500" />;
      case 'review_received':
        return <Star className="h-5 w-5 text-yellow-500" />;
      default:
        return <Bell className="h-5 w-5 text-primary" />;
    }
  };

  const getNotificationBadge = (type: string) => {
    switch (type) {
      case 'reservation_request':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">Reservation Request</Badge>;
      case 'reservation_approved':
        return <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">Approved</Badge>;
      case 'reservation_rejected':
        return <Badge variant="secondary" className="bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300">Rejected</Badge>;
      case 'reservation_cancelled':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300">Cancelled</Badge>;
      case 'message':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">Message</Badge>;
      case 'review_received':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300">Review</Badge>;
      default:
        return <Badge variant="secondary">System</Badge>;
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with your activity</p>
        </div>
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">Stay updated with your activity</p>
        </div>
        {notifications.some(n => !n.isRead) && (
          <Button variant="outline" size="sm" onClick={async () => {
            await notificationAPI.markAllAsRead();
            fetchNotifications();
            toast.success('All notifications marked as read');
          }}>
            Mark all as read
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => (
          <Card
            key={notif.id}
            className={`transition-all ${!notif.isRead ? "bg-primary/5 border-primary/20 shadow-sm" : "hover:bg-muted/50"}`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                  {getNotificationIcon(notif.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold">{notif.title}</h3>
                    {getNotificationBadge(notif.type)}
                    {!notif.isRead && <div className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                  </div>
                  <p className="text-sm text-muted-foreground">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(notif.createdAt).toLocaleString()}
                  </p>
                  
                  {/* Action buttons for reservation requests */}
                  {notif.type === 'reservation_request' && notif.relatedEntityType === 'reservation' && notif.relatedEntityId && !notif.isRead && (
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        onClick={() => handleApproveReservation(notif.relatedEntityId!, notif.id)}
                        disabled={actionLoading === notif.id}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        {actionLoading === notif.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1" />
                        ) : (
                          <Check className="h-4 w-4 mr-1" />
                        )}
                        Accept
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleRejectReservation(notif.relatedEntityId!, notif.id)}
                        disabled={actionLoading === notif.id}
                      >
                        {actionLoading === notif.id ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-1" />
                        ) : (
                          <X className="h-4 w-4 mr-1" />
                        )}
                        Decline
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                      >
                        <Link href={`/user-dashboard/my-rentals`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  )}

                  {/* Link to view approved/rejected/cancelled reservations */}
                  {['reservation_approved', 'reservation_rejected', 'reservation_cancelled'].includes(notif.type) && notif.relatedEntityId && (
                    <div className="mt-3">
                      <Button size="sm" variant="outline" asChild>
                        <Link href={`/user-dashboard/my-rentals`}>
                          View My Rentals
                        </Link>
                      </Button>
                    </div>
                  )}

                  {/* Mark as read button for unread notifications without actions */}
                  {!notif.isRead && notif.type !== 'reservation_request' && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="mt-2"
                      onClick={() => handleMarkAsRead(notif.id)}
                    >
                      Mark as read
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium">No notifications yet</h3>
            <p className="text-muted-foreground">You'll see notifications here when there's activity on your account</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default function UserDashboardNotifications() {
  return (
    <NotificationsContent />
  );
}