import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ItemCard } from "@/components/item-card"
import { MarketplaceFilters } from "@/components/marketplace-filters"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SlidersHorizontal, UserPlus } from "lucide-react"
import Link from "next/link"

export default function VisitorMarketplacePage() {
  const items = [
    {
      title: "Pro Concrete Drill SDS Max",
      price: "1,200",
      image: "/drill.jpg",
      rating: 5,
      isPopular: true,
      userImage: "/user1.png",
    },
    {
      title: "Mountain Bike - Giant Trance 29",
      price: "3,500",
      image: "/bike.jpg",
      rating: 4,
      userImage: "/user2.png",
    },
    {
      title: "Projector Epson 4K Home Cinema",
      price: "5,000",
      image: "/projector.jpg",
      rating: 5,
      userImage: "/user3.png",
    },
    {
      title: "Camping Kit for 4 People (Tent + Sleep)",
      price: "2,000",
      image: "/camping-tent-in-sunset-nature.jpg",
      rating: 5,
      isPopular: true,
      userImage: "/user4.png",
    },
    {
      title: "Professional Sound System 2000W",
      price: "8,000",
      image: "/sound-system.jpg",
      rating: 4,
      userImage: "/user5.png",
    },
    {
      title: "Electric Lawn Mower - 40cm",
      price: "1,800",
      image: "/lawn-mower.jpg",
      rating: 3,
      userImage: "/user6.png",
    },
    {
      title: "GoPro Hero 12 Black",
      price: "2,500",
      image: "/gopro-camera.jpg",
      rating: 5,
      userImage: "/user1.png",
    },
    {
      title: "Carpet Cleaner Machine",
      price: "1,500",
      image: "/carpet-cleaner-machine.png",
      rating: 4,
      userImage: "/user2.png",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-muted/5">
      <Header />

      {/* Visitor CTA Banner */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold mb-2">Join DZ-RentIT Today</h2>
              <p className="text-white/90">
                Create an account to rent items, contact owners, and start earning from your unused belongings
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 font-semibold rounded-full px-8 shrink-0"
            >
              <Link href="/signup">
                <UserPlus className="mr-2 h-5 w-5" />
                Create Free Account
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8 sticky top-24 h-fit">
            <MarketplaceFilters />
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Browse Marketplace</h1>
                <p className="text-muted-foreground">Found {items.length} items available in Algiers</p>
              </div>
              <Button variant="outline" className="lg:hidden gap-2 bg-transparent">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </div>

            {/* Sign up prompt card */}
            <Card className="p-6 bg-muted/50 border-primary/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Want to rent or list an item?</h3>
                  <p className="text-sm text-muted-foreground">Create an account to unlock full marketplace access</p>
                </div>
                <Button asChild className="bg-primary hover:bg-primary/90 rounded-full px-6 shrink-0">
                  <Link href="/signup">Sign Up Now</Link>
                </Button>
              </div>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {items.map((item, idx) => (
                <ItemCard key={idx} {...item} />
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <Button variant="outline" className="rounded-full px-8 bg-transparent">
                Load more items
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
