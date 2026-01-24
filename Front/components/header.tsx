"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Menu, User, LogOut, Package, ShoppingCart } from "lucide-react"
import { useState } from "react"
// <CHANGE> Added ThemeToggle for dark mode
import { ThemeToggle } from "@/components/theme-toggle"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            <span className="text-base">🇬🇧</span>
            <span>GB</span>
          </button>
          <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors whitespace-nowrap">
            How Dz-RentIT works
          </Link>
          <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Guarantee
          </Link>
          <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            FAQs
          </Link>
          <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-3">
            {/* <CHANGE> Added theme toggle button */}
            <ThemeToggle />
            
            {isAuthenticated ? (
              // User is logged in
              <div className="flex items-center gap-2">
                <Button asChild variant="outline" className="rounded-full px-4 font-medium">
                  <Link href="/user-dashboard">
                    <Package className="h-4 w-4 mr-2" />
                    My Items
                  </Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-4 font-medium">
                  <Link href="/user-dashboard">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    My Rentals
                  </Link>
                </Button>
                
                {/* User dropdown menu */}
                <div className="relative">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-9 w-9 rounded-full p-0 overflow-hidden"
                  >
                    <User className="h-5 w-5" />
                  </Button>
                  
                  {/* Dropdown could be implemented here */}
                </div>
                
                <Button 
                  variant="outline" 
                  onClick={handleLogout}
                  className="rounded-full px-4 font-medium"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              // User is not logged in
              <>
                <Button asChild className="bg-green-600 hover:bg-green-700 text-white font-medium rounded-full px-6">
                  <Link href="/signup">Create account</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-6 font-medium">
                  <Link href="/login">Log in</Link>
                </Button>
              </>
            )}
          </div>

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t bg-background">
          <nav className="container mx-auto flex flex-col gap-4 p-4">
            <button className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors justify-start">
              <span className="text-base">🇬🇧</span>
              <span>GB</span>
            </button>
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              How Dz-RentIT works
            </Link>
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Guarantee
            </Link>
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              FAQs
            </Link>
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-2 border-t">
              {/* <CHANGE> Added theme toggle in mobile menu */}
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium">Theme</span>
                <ThemeToggle />
              </div>
              
              {isAuthenticated ? (
                // User is logged in
                <>
                  <Button asChild variant="outline" className="justify-start rounded-full font-medium">
                    <Link href="/user-dashboard">
                      <Package className="h-4 w-4 mr-2" />
                      My Items
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="justify-start rounded-full font-medium">
                    <Link href="/user-dashboard">
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      My Rentals
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    className="justify-start rounded-full font-medium"
                  >
                    <Link href="/user-dashboard">
                      <User className="h-4 w-4 mr-2" />
                      My Profile
                    </Link>
                  </Button>
                  <Button 
                    variant="destructive"
                    onClick={handleLogout}
                    className="justify-start rounded-full font-medium"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                // User is not logged in
                <>
                  <Button asChild className="bg-green-600 hover:bg-green-700 text-white font-medium rounded-full">
                    <Link href="/signup">Create account</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full font-medium">
                    <Link href="/login">Log in</Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
