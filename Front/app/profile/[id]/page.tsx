"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Star, ShieldCheck, Mail, Phone, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/context/AuthContext"
import { useEffect, useState } from "react"
import { itemAPI, userAPI, reviewAPI, getUploadUrl } from "@/lib/api"
import { Item } from "@/types/item"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function UserProfilePage() {
  const { user: authenticatedUser, isAuthenticated } = useAuth();
  const params = useParams();
  const userId = params.id as string;

  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        // Fetch user's profile data
        console.log("Fetching user profile for ID:", userId);
        const response = await userAPI.getUserById(userId) as any;
        console.log("User profile response:", response);
        
        if (response && response.success && response.data?.user) {
          console.log("Setting user from response.data.user:", response.data.user);
          setUser(response.data.user);
        } else if (response && response.data && typeof response.data === 'object') {
          // Handle case where user data might be in data directly
          console.log("Setting user from response.data:", response.data);
          setUser(response.data);
        } else if (response && response.user) {
          // Handle case where response is directly the data
          console.log("Setting user from response.user:", response.user);
          setUser(response.user);
        } else {
          console.error("Failed to fetch user data - unexpected response structure:", response);
          setUser(null);
        }

        // Fetch user's items
        try {
          const itemsResponse = await itemAPI.getItems({ ownerId: userId }) as any;
          if (itemsResponse && itemsResponse.success) {
            setItems(itemsResponse.data?.items || []);
          } else if (itemsResponse?.items) {
            setItems(itemsResponse.items || []);
          }
        } catch (itemsError) {
          console.error("Error fetching user items:", itemsError);
          setItems([]);
        }

        // Fetch user's reviews
        try {
          const reviewsResponse = await reviewAPI.getUserReviews(userId) as any;
          if (reviewsResponse && reviewsResponse.success) {
            setReviews(reviewsResponse.data?.reviews || []);
          } else if (reviewsResponse?.reviews) {
            setReviews(reviewsResponse.reviews || []);
          }
        } catch (reviewsError) {
          console.error("Error fetching user reviews:", reviewsError);
          setReviews([]);
        }
      } catch (error) {
        console.error("Error fetching user profile:", error);
        setUser(null);
      } finally {
        setLoading(false);
        setReviewsLoading(false);
      }
    }

    if (userId) {
      fetchUserProfile();
    }
  }, [userId]);

  if (loading) {
    return (
      <>
        {isAuthenticated ? <AuthenticatedHeader /> : <Header />}
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        {isAuthenticated ? <AuthenticatedHeader /> : <Header />}
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold mb-4">User Not Found</h2>
            <p className="text-muted-foreground mb-6">The user profile you're looking for doesn't exist.</p>
            <Button asChild>
              <Link href="/marketplace">Back to Marketplace</Link>
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {isAuthenticated ? <AuthenticatedHeader /> : <Header />}

      <main className="flex-1 bg-muted/5 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: User Info */}
            <div className="space-y-6">
              <Card className="text-center overflow-hidden border-none shadow-md">
                <div className="h-24 bg-primary" />
                <CardContent className="pt-0 -mt-12 space-y-4">
                  <Avatar className="h-24 w-24 mx-auto border-4 border-white shadow-lg">
                    <AvatarImage 
                      src={getUploadUrl(user.profilePicture)} 
                      alt={`${user.firstName} ${user.lastName}`} 
                    />
                    <AvatarFallback className="text-2xl">
                      {user.firstName[0]}{user.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                    <p className="text-muted-foreground flex items-center justify-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" /> {user.city || "Algiers"}, DZ
                    </p>
                    <div className="mt-2">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        user.role === 'admin'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {(user.role && user.role.charAt(0).toUpperCase() + user.role.slice(1)) || 'User'}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-center gap-4 py-2 border-y">
                    <div className="text-center">
                      <p className="text-lg font-bold">
                        {typeof user.averageRating === 'number'
                          ? user.averageRating.toFixed(1)
                          : typeof user.averageRating === 'string'
                            ? parseFloat(user.averageRating).toFixed(1)
                            : "5.0"}
                      </p>
                      <p className="text-[10px] text-muted-foreground uppercase">Rating</p>
                    </div>
                    <div className="text-center border-x px-4">
                      <p className="text-lg font-bold">{items.length}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Items</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold">
                        {user.createdAt ? new Date().getFullYear() - new Date(user.createdAt).getFullYear() : '?'}y
                      </p>
                      <p className="text-[10px] text-muted-foreground uppercase">Member</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-left pt-2">
                    {user.isEmailVerified && (
                      <div className="flex items-center gap-2 text-sm">
                        <ShieldCheck className="h-4 w-4 text-green-600" />
                        <span>Identity Verified</span>
                      </div>
                    )}
                    {user.email && (
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span>{user.email}</span>
                      </div>
                    )}
                    {user.phoneNumber && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{user.phoneNumber}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Action buttons for authenticated users */} 
                  {isAuthenticated && authenticatedUser?.id !== user.id && (
                    <Button className="w-full bg-primary hover:bg-primary/90 rounded-full" asChild>
                      <Link href={`/chat?userId=${user.id}`}>Contact User</Link>
                    </Button>
                  )}
                  
                  {isAuthenticated && authenticatedUser?.id === user.id && (
                    <Button className="w-full bg-primary hover:bg-primary/90 rounded-full" asChild>
                      <Link href="/user-dashboard/profile">Edit My Profile</Link>
                    </Button>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Badges</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-none">
                    Super Host
                  </Badge>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-none">
                    Eco-conscious
                  </Badge>
                  <Badge variant="secondary" className="bg-green-100 text-green-800 border-none">
                    Fast Responder
                  </Badge>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle>About Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    DIY enthusiast and outdoor adventurer. I've collected a lot of high-quality tools and equipment over
                    the years and love being able to share them with the local community in Algiers. I take great care
                    of my gear and expect the same from renters. Feel free to message me with any questions!
                  </p>
                </CardContent>
              </Card>

              <div>
                <h3 className="text-xl font-bold mb-6">Active Listings</h3>
                {items.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                      <Card key={item.id}>
                        <CardContent className="p-4 space-y-3">
                          <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                            <img
                              src={getUploadUrl(item.photos?.[0]?.url)}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="space-y-2">
                            <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-bold text-primary">{item.dailyPrice} DZD/day</span>
                              <Badge variant={item.isAvailable ? "default" : "secondary"}>
                                {item.isAvailable ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{item.totalRentals || 0} total rentals</p>
                            <div className="flex gap-2 pt-2">
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                                <Link href={`/item/${item.id}`}>
                                  View
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-muted rounded-lg">
                    <p className="text-muted-foreground">This user hasn't listed any items yet.</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6">Reviews ({user.totalRatings || 0})</h3>
                {reviewsLoading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review, index) => (
                      <div key={review.id || index} className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={getUploadUrl(review.reviewer?.profilePicture)} />
                              <AvatarFallback>
                                {review.reviewer?.firstName?.charAt(0)}{review.reviewer?.lastName?.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-bold">{review.reviewer?.firstName} {review.reviewer?.lastName}</p>
                              <p className="text-xs text-muted-foreground">
                                {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'Date unknown'}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, j) => (
                              <Star
                                key={j}
                                className={`h-3 w-3 ${j < review.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {review.comment || 'No comment provided'}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-muted rounded-lg">
                    <p className="text-muted-foreground">No reviews yet for this user.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}