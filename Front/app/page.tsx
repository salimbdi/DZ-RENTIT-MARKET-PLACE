"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, MapPin, Calendar, Star, Shield, Users, Heart } from "lucide-react"
import { ItemCard } from "@/components/item-card"
import { FeatureSection } from "@/components/feature-section"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useState } from "react"
import Link from "next/link"
import ProtectedRoute from "@/components/ProtectedRoute"

export default function Home() {
  const [showLoginDialog, setShowLoginDialog] = useState(false)

  const handleSearch = () => {
    setShowLoginDialog(true)
  }

  return (
    <ProtectedRoute requireAuth={false}>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <img
                src="/camping-tent-in-sunset-nature.jpg"
                alt="Hero Background"
                className="w-full h-full object-cover brightness-75"
              />
            </div>

            <div className="container relative z-10 px-4 text-center text-white space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">Borrow instead of buying</h1>
                <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto opacity-90 text-pretty">
                  The trusted platform to borrow the things you need and make money from the things you own.
                </p>
              </div>

              <div className="max-w-4xl mx-auto bg-white rounded-full p-1.5 shadow-2xl flex flex-col md:flex-row items-center gap-2">
                <div className="flex-1 flex items-center px-4 gap-2 w-full">
                  <Search className="h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for what you want to rent"
                    className="border-none shadow-none focus-visible:ring-0 text-foreground py-6 text-base"
                  />
                </div>
                <div className="hidden md:flex items-center px-4 border-l gap-2 shrink-0">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Set location (change)</span>
                </div>
                <div className="hidden md:flex items-center px-4 border-l gap-2 shrink-0">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Select Date (change)</span>
                </div>
                <Button
                  size="lg"
                  className="rounded-full px-8 h-12 w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-semibold"
                  onClick={handleSearch}
                >
                  Search
                </Button>
              </div>
            </div>
          </section>

          <section className="py-20 bg-gradient-to-b from-background to-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center space-y-6 mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">About DZ-RentIT</h2>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  DZ-RentIT is Algeria's premier peer-to-peer rental marketplace, connecting people who need items with
                  those who have them. We believe in sustainable consumption, community trust, and making quality products
                  accessible to everyone.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-card border rounded-2xl p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold">Trust & Safety</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every user is verified, and all transactions are protected. Rent with confidence knowing you're
                    covered.
                  </p>
                </div>

                <div className="bg-card border rounded-2xl p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-16 w-16 mx-auto rounded-full bg-secondary/10 flex items-center justify-center">
                    <Users className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold">Community Driven</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Join thousands of Algerians sharing and renting items. Build connections while earning and saving
                    money.
                  </p>
                </div>

                <div className="bg-card border rounded-2xl p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-16 w-16 mx-auto rounded-full bg-green-500/10 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold">Sustainable Future</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Reduce waste and environmental impact by sharing resources. Every rental helps build a greener
                    Algeria.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Recently Active Items */}
        <section className="py-16 container mx-auto px-4">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl md:text-3xl font-bold">Recently active items</h2>
              <Button variant="outline" asChild className="hidden md:inline-flex bg-transparent">
                <Link href="/marketplace/visitor">View All</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              <ItemCard
                title="Vax spotwash cdsw-msxd max duo carpet cleaner"
                price="1,500"
                image="/carpet-cleaner-machine.png"
                rating={5}
                isPopular
                userImage="/diverse-user-avatars.png"
              />
              <ItemCard
                title="Gopro hero 12 plus accessories"
                price="2,500"
                image="/gopro-camera.jpg"
                rating={5}
                isPopular
                userImage="/diverse-woman-avatar.png"
              />
              <ItemCard
                title="Sigma 16-28mm 2.8 - Sony E Mount - Full Frame Lens"
                price="4,000"
                image="/camera-lens.png"
                rating={5}
                isPopular
                userImage="/photographer-avatar.png"
              />
            </div>
            <div className="text-center md:hidden">
              <Button variant="outline" asChild className="w-full bg-transparent">
                <Link href="/marketplace/visitor">View All Items</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">Some love from our users</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-card border p-6 rounded-xl shadow-sm space-y-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <span className="text-xs text-muted-foreground">an hour ago</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} className="h-3 w-3 fill-red-500 text-red-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm font-medium leading-relaxed">
                    "Easy and everything went smoothly - James was great to deal with and responded quickly..."
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Morten D rented Roof Box Exodus 360L Black car luggage ...
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top List 2024 */}
        <section className="py-20 container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-3xl border-2 border-dashed border-muted p-12 text-center space-y-6 bg-gradient-to-br from-yellow-50/50 to-orange-50/50 dark:from-yellow-950/20 dark:to-orange-950/20">
            <div className="h-20 w-20 mx-auto rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white shadow-xl">
              <Star className="h-10 w-10 fill-current" />
            </div>
            <h2 className="text-3xl font-bold">Top list 2024</h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty">
              Are you unsure about what you can actually rent out on a platform where you can rent (almost) anything?
              Let yourself be inspired by the list of the most rented products on Dz_RentIT last year.
            </p>
            <Button size="lg" className="mt-4" asChild>
              <Link href="/marketplace/visitor">Explore Top Items</Link>
            </Button>
          </div>
        </section>

        <FeatureSection />
      </main>

      <Footer />

      <Dialog open={showLoginDialog} onOpenChange={setShowLoginDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Login Required</DialogTitle>
            <DialogDescription className="text-base pt-2">
              You must be logged in to search and rent items. Join DZ-RentIT today to access thousands of products!
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex-col sm:flex-col gap-3 pt-4">
            <Button asChild size="lg" className="w-full">
              <Link href="/login">Login to Continue</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
              <Link href="/signup">Create an Account</Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </ProtectedRoute>
  )
}