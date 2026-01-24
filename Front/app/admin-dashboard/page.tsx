"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, DollarSign, TrendingUp } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

function AdminOverview() {
  const stats = [
    { title: "Total Users", value: "12,847", change: "+12.5%", icon: Users },
    { title: "Active Listings", value: "3,452", change: "+8.2%", icon: Package },
    { title: "Total Revenue", value: "DZD 2.4M", change: "+23.1%", icon: DollarSign },
    { title: "Active Rentals", value: "1,289", change: "+15.3%", icon: TrendingUp },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Monitor and manage the DZ-RentIT platform</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600 font-medium">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function UserManagementContent() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">User Management</h1>
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">User table and verification controls would be here.</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AdminDashboardPage() {
  const [activeSection, setActiveSection] = useState("overview")
  const [settingsOpen, setSettingsOpen] = useState(false)

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <AdminOverview />
      case "users":
        return <UserManagementContent />
      // ... other cases ...
      default:
        return <AdminOverview />
    }
  }

  return (
    <div className="space-y-8">
      {renderContent()}

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Admin Settings</DialogTitle>
            <DialogDescription>Manage global platform configurations</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <Label>Maintenance Mode</Label>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <Label>New User Signups</Label>
              <Switch defaultChecked />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
