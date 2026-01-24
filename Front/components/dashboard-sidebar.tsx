"use client"

import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  CalendarDays,
  MessageSquare,
  Bell,
  Settings,
  User,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "next/navigation"

const navItems = [
  { name: "Overview", id: "overview", href: "/user-dashboard/overview", icon: LayoutDashboard },
  { name: "My Items", id: "items", href: "/user-dashboard/my-items", icon: Package },
  { name: "Add Item", id: "add-item", href: "/user-dashboard/add-item", icon: PlusCircle },
  { name: "My Rentals", id: "rentals", href: "/user-dashboard/my-rentals", icon: CalendarDays },
  { name: "Messages", id: "messages", href: "/user-dashboard/messages", icon: MessageSquare },
  { name: "Notifications", id: "notifications", href: "/user-dashboard/notifications", icon: Bell },
  { name: "Profile", id: "profile", href: "/user-dashboard/profile", icon: User },
  { name: "Settings", id: "settings", href: "/user-dashboard/settings", icon: Settings },
]

interface DashboardSidebarProps {
  activeSection?: string
  onSectionChange?: (section: string) => void
  onSettingsOpen?: () => void
}

export function DashboardSidebar({
  // activeSection and callbacks are no longer needed since we're using Next.js routing
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <aside className="w-64 border-r bg-card flex flex-col h-[calc(100vh-64px)] sticky top-16">
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t space-y-3">
        <div className="flex items-center justify-between px-4 py-2">
          <span className="text-sm font-medium text-muted-foreground">Theme</span>
          <ThemeToggle />
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 w-full transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </aside>
  )
}
