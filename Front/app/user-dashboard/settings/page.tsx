"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export default function UserDashboardSettings() {
  const [emailNotifs, setEmailNotifs] = useState(true)
  const [pushNotifs, setPushNotifs] = useState(true)
  const [profilePublic, setProfilePublic] = useState(true)
  const [showEmail, setShowEmail] = useState(false)

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and settings</p>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-notifs" className="cursor-pointer flex-1">
                Email notifications
              </Label>
              <Switch 
                id="email-notifs" 
                checked={emailNotifs}
                onCheckedChange={setEmailNotifs}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="push-notifs" className="cursor-pointer flex-1">
                Push notifications
              </Label>
              <Switch 
                id="push-notifs" 
                checked={pushNotifs}
                onCheckedChange={setPushNotifs}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Privacy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="profile-public" className="cursor-pointer flex-1">
                Public profile
              </Label>
              <Switch 
                id="profile-public" 
                checked={profilePublic}
                onCheckedChange={setProfilePublic}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="show-email" className="cursor-pointer flex-1">
                Show email to verified users
              </Label>
              <Switch 
                id="show-email" 
                checked={showEmail}
                onCheckedChange={setShowEmail}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full">
              Change Password
            </Button>
            <Button variant="destructive" className="w-full">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}