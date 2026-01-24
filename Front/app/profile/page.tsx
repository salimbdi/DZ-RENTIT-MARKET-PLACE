"use client"

import { AuthenticatedHeader } from "@/components/authenticated-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Star, ShieldCheck, Mail, Phone, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/context/AuthContext"
import { useEffect, useState } from "react"
import { itemAPI, getUploadUrl } from "@/lib/api"
import { Item } from "@/types/item"
import { ItemCard } from "@/components/item-card"

export default function ProfilePage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserItems = async () => {
      if (!user) return;
      try {
        const response = await itemAPI.getMyItems();
        // Handle nested response data structure
        const itemsData = (response as any).data?.items || (response as any).data || [];
        setItems(Array.isArray(itemsData) ? itemsData : []);
      } catch (error) {
        console.error("Error fetching items:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchUserItems();
  }, [user]);

  if (!user) return <div className="flex justify-center items-center h-screen"><Loader2 className="animate-spin h-10 w-10" /></div>;

  return (
    <div className="min-h-screen flex flex-col">
      <AuthenticatedHeader />

      <main className="flex-1 bg-muted/5 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: User Info */}
            <div className="space-y-6">
              <Card className="text-center overflow-hidden border-none shadow-md">
                <div className="h-24 bg-primary" />
                <CardContent className="pt-0 -mt-12 space-y-4">
                  <Avatar className="h-24 w-24 mx-auto border-4 border-white shadow-lg">
                    <AvatarImage src={getUploadUrl(user.profilePicture)} alt={`${user.firstName} ${user.lastName}`} />
                    <AvatarFallback className="text-2xl">{user.firstName[0]}{user.lastName[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-2xl font-bold">{user.firstName} {user.lastName}</h2>
                    <p className="text-muted-foreground flex items-center justify-center gap-1 text-sm">
                      <MapPin className="h-3 w-3" /> Algiers, DZ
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
                      <p className="text-lg font-bold">{new Date().getFullYear() - new Date(user.createdAt).getFullYear()}y</p>
                      <p className="text-[10px] text-muted-foreground uppercase">Member</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-left pt-2">
                    <div className="flex items-center gap-2 text-sm">
                      <ShieldCheck className="h-4 w-4 text-green-600" />
                      <span>Identity Verified</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{user.phoneNumber || "No phone added"}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 rounded-full" asChild>
                    <Link href={`/profile/${user.id}`}>View Public Profile</Link>
                  </Button>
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
                <h3 className="text-xl font-bold mb-6">Active Listings ({items.length})</h3>
                {loading ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  </div>
                ) : items.length === 0 ? (
                  <div className="text-center py-8 bg-card rounded-xl border">
                    <p className="text-muted-foreground">No items listed yet.</p>
                    <Button className="mt-4" onClick={() => window.location.href = '/user-dashboard/add-item'}>
                      Add Your First Item
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {items.map((item) => (
                      <div key={item.id} className="bg-card rounded-xl border shadow-sm overflow-hidden flex flex-col cursor-pointer hover:shadow-md transition-shadow" onClick={() => window.location.href = `/item/${item.id}`}>
                        <div className="aspect-video bg-muted relative">
                          <img
                            src={getUploadUrl(item.photos?.[0]?.url)}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 flex-1">
                          <h4 className="font-bold mb-1">{item.title}</h4>
                          <p className="text-sm text-primary font-bold">DZD {item.pricePerDay?.toLocaleString()} /day</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold mb-6">Reviews (48)</h3>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={`/user${i}.png`} />
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-bold">Kamel B.</p>
                            <p className="text-xs text-muted-foreground">December 2024</p>
                          </div>
                        </div>
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        "Amine was very helpful and the drill worked perfectly for my renovation project. Highly
                        recommend renting from him!"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
