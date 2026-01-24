"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, CalendarDays, Star, TrendingUp, Bell, User, PlusCircle, Loader2, Upload } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "@/context/AuthContext"
import { itemAPI, reservationAPI, userAPI, getUploadUrl } from "@/lib/api"
import { Item } from "@/types/item"
import { Reservation } from "@/types/reservation"
import { toast } from "sonner"

function ProfileContent() {
  const { user, refreshUser } = useAuth();

  const [userData, setUserData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    bio: '',
    profilePicturePreview: getUploadUrl(user?.profilePicture)
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUserData({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phoneNumber: user?.phoneNumber || '',
      bio: '',
      profilePicturePreview: getUploadUrl(user?.profilePicture)
    });
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const profileData = {
        firstName: userData.firstName,
        lastName: userData.lastName,
        phoneNumber: userData.phoneNumber
      };

      const response = await userAPI.updateProfile(profileData);
      if (response.success) {
        await refreshUser();
        toast.success('Profile updated successfully!');
      } else {
        throw new Error(response.message || 'Failed to update profile');
      }
    } catch (error: any) {
      console.error('Error updating profile:', error);
      toast.error(error.response?.data?.message || error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfilePictureChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Simple validation for image file
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    // Create a preview
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        // Update local state to show the preview immediately
        setUserData(prev => ({
          ...prev,
          profilePicturePreview: event.target!.result as string
        }));
      }
    };
    reader.readAsDataURL(file);

    try {
      setLoading(true);

      // Create FormData to send the file
      const formData = new FormData();
      formData.append('profilePicture', file);

      // Call API to update profile picture
      const response = await userAPI.updateProfilePicture(file);

      if (response.success) {
        // Refresh the user data to update profile picture
        await refreshUser();
        toast.success('Profile picture updated successfully!');
      } else {
        throw new Error(response.message || 'Failed to update profile picture');
      }
    } catch (error: any) {
      console.error('Error updating profile picture:', error);
      toast.error(error.response?.data?.message || error.message || 'Failed to update profile picture');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">Manage your public profile information</p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img
                src={userData.profilePicturePreview || "/placeholder-user.jpg"}
                alt="Profile"
                width={96}
                height={96}
                className="rounded-full object-cover border-4 border-primary/20"
              />
              <label className="absolute bottom-0 right-0 bg-primary p-2 rounded-full cursor-pointer">
                <Upload className="h-4 w-4 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleProfilePictureChange}
                />
              </label>
            </div>
            <div>
              <h2 className="text-xl font-bold">{userData.firstName} {userData.lastName}</h2>
              <p className="text-muted-foreground">Member since {user && new Date(user.createdAt).getFullYear()}</p>
              <div className="flex gap-2 mt-2">
                <Badge className="">Verified User</Badge>
                {user && (
                  <Badge className={
                    user.role === 'admin'
                      ? 'bg-red-500 hover:bg-red-500'
                      : 'bg-blue-500 hover:bg-blue-500'
                  }>
                    {(user.role && user.role.charAt(0).toUpperCase() + user.role.slice(1)) || 'User'}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                value={userData.firstName}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                value={userData.lastName}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={userData.email}
                onChange={handleChange}
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                value={userData.phoneNumber}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={userData.bio}
                onChange={handleChange}
                placeholder="Tell others about yourself..."
                rows={4}
              />
            </div>

            <Button type="submit" size="lg" disabled={loading} className="w-full">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Saving...' : 'Save Changes'}
            </Button>

            <Button type="button" variant="outline" className="w-full" asChild>
              <Link href={`/profile/${user.id}`}>View Public Profile</Link>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default function UserDashboardProfile() {
  return (
    <ProfileContent />
  );
}