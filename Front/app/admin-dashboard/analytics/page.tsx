"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Package, ShoppingCart, Loader2, CalendarDays, Calendar, Star, AlertCircle } from "lucide-react"
import { adminAPI } from "@/lib/api"

interface Stats {
  totals: {
    users: number;
    items: number;
    reservations: number;
    reports: number;
    activeReservations: number;
    pendingItems: number;
    availableItems: number;
  };
  platform?: any;
}

interface RecentReservation {
  id: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: string;
  item?: { title: string };
  renter?: { firstName: string; lastName: string };
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [recentReservations, setRecentReservations] = useState<RecentReservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, reservationsRes] = await Promise.all([
          adminAPI.getPlatformStats() as any,
          adminAPI.getAllReservations({ limit: 5, page: 1 }) as any
        ]);
        setStats(statsRes.data);
        setRecentReservations(reservationsRes.data?.reservations || []);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Users",
      value: stats?.totals?.users || 0,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30",
    },
    {
      title: "Total Items",
      value: stats?.totals?.items || 0,
      icon: Package,
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30",
    },
    {
      title: "Total Reservations",
      value: stats?.totals?.reservations || 0,
      icon: Calendar,
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30",
    },
    {
      title: "Reports",
      value: stats?.totals?.reports || 0,
      icon: AlertCircle,
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900/30",
    },
  ];


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300';
      case 'approved': case 'confirmed': case 'active': return 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300';
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300';
      case 'cancelled': case 'rejected': return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300';
      default: return '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Platform performance and insights</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className={`p-2 rounded-full ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value.toLocaleString()}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Platform Status */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">Pending Items</span>
                </div>
                <Badge variant="secondary">{stats?.totals?.pendingItems || 0}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Open Reports</span>
                </div>
                <Badge variant="destructive">{stats?.totals?.reports || 0}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Active Reservations</span>
                </div>
                <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                  {stats?.totals?.activeReservations || 0}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">User Base</span>
                  <Badge variant="default" className="bg-green-600">
                    {(stats?.totals?.users || 0) > 0 ? 'Active' : 'No Users'}
                  </Badge>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${Math.min(((stats?.totals?.users || 0) / 100) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Item Availability</span>
                  <Badge variant="default">
                    {stats?.totals?.items ? Math.round(((stats.totals.availableItems || 0) / stats.totals.items) * 100) + '%' : '0%'}
                  </Badge>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{
                      width: `${stats?.totals?.items ? ((stats.totals.availableItems || 0) / stats.totals.items) * 100 : 0}%`
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Booking Activity</span>
                  <Badge variant="default" className="bg-blue-600">
                    {(stats?.totals?.activeReservations || 0) > 0 ? 'Active' : 'Quiet'}
                  </Badge>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${Math.min(((stats?.totals?.activeReservations || 0) * 10), 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reservations */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reservations</CardTitle>
        </CardHeader>
        <CardContent>
          {recentReservations.length > 0 ? (
            <div className="space-y-4">
              {recentReservations.slice(0, 5).map((reservation) => (
                <div key={reservation.id} className="flex items-center justify-between border-b last:border-0 pb-3 last:pb-0">
                  <div>
                    <p className="font-medium">{reservation.item?.title || 'Unknown Item'}</p>
                    <p className="text-sm text-muted-foreground">
                      by {reservation.renter?.firstName} {reservation.renter?.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(reservation.startDate).toLocaleDateString()} - {new Date(reservation.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{reservation.totalPrice?.toLocaleString()} DZD</p>
                    <Badge className={getStatusColor(reservation.status)}>
                      {reservation.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-4">No recent reservations</p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
