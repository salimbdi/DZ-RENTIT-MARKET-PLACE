"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { Bell, MessageSquare, User, Menu, Search, PlusCircle, LogOut } from "lucide-react"
import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// <CHANGE> Added ThemeToggle for dark mode
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"
import { getUploadUrl } from "@/lib/api"

export function AuthenticatedHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Logo />

          <nav className="hidden lg:flex items-center gap-6">
            <Link
              href="/marketplace"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Marketplace
            </Link>
            <Link
              href="/user-dashboard/my-rentals"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              My Rentals
            </Link>
            <Link
              href="/user-dashboard/my-items"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              My Listings
            </Link>
          </nav>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-4">
            {/* <CHANGE> Added theme toggle button */}
            <ThemeToggle />

            <Button variant="ghost" size="icon" asChild>
              <Link href="/marketplace">
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Link>
            </Button>

            <Button variant="ghost" size="icon" asChild>
              <Link href="/chat">
                <MessageSquare className="h-5 w-5" />
                <span className="sr-only">Messages</span>
              </Link>
            </Button>

            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>

            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full">
              <Link href="/user-dashboard/add-item">
                <PlusCircle className="mr-2 h-4 w-4" />
                Lend Item
              </Link>
            </Button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0">
                <Avatar className="h-10 w-10 border-2 border-primary/20 hover:border-primary transition-colors">
                  <AvatarImage src={getUploadUrl(user?.profilePicture)} alt="User avatar" />
                  <AvatarFallback>
                    {user && `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{user?.firstName} {user?.lastName}</p>
                  <p className="text-xs leading-none text-muted-foreground">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {user?.role === 'admin' && (
                <DropdownMenuItem asChild>
                  <Link href="/admin-dashboard">Admin Dashboard</Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem asChild>
                <Link href="/user-dashboard">User Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/profile/${user?.id}`}>My Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/user-dashboard/settings">Settings</Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-destructive" 
                onClick={handleLogout}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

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
            <Link href="/marketplace" className="text-sm font-medium">
              Marketplace
            </Link>
            <Link href="/user-dashboard/my-rentals" className="text-sm font-medium">
              My Rentals
            </Link>
            <Link href="/user-dashboard/my-items" className="text-sm font-medium">
              My Listings
            </Link>
            <Link href="/chat" className="text-sm font-medium">
              Messages
            </Link>
            <Link href="/user-dashboard/add-item" className="text-sm font-medium text-primary">
              Lend Item
            </Link>
            <DropdownMenuSeparator />
            {/* <CHANGE> Added theme toggle in mobile menu */}
            <div className="flex items-center justify-between py-2">
              <span className="text-sm font-medium">Theme</span>
              <ThemeToggle />
            </div>
            {user?.role === 'admin' && (
              <Link href="/admin-dashboard" className="text-sm font-medium">
                Admin Dashboard
              </Link>
            )}
            <Link href="/user-dashboard" className="text-sm font-medium">
              User Dashboard
            </Link>
            <Link href={`/profile/${user?.id}`} className="text-sm font-medium">
              Profile
            </Link>
            <Link href="/user-dashboard/settings" className="text-sm font-medium">
              Settings
            </Link>
            <Button 
              variant="destructive" 
              className="w-full mt-2"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
