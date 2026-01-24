"use client"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  LayoutDashboard,
  Users,
  Package,
  Shield,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"

const adminNavItems = [
  { name: "Overview", href: "/admin-dashboard/overview", icon: LayoutDashboard },
  { name: "Users", href: "/admin-dashboard/users", icon: Users },
  { name: "Items", href: "/admin-dashboard/items", icon: Package },
  { name: "Analytics", href: "/admin-dashboard/analytics", icon: BarChart3 },
  { name: "Settings", href: "/admin-dashboard/settings", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <aside className="w-64 border-r bg-card flex flex-col h-[calc(100vh-64px)] sticky top-16 shadow-sm">
      <div className="p-4 border-b bg-destructive/5">
        <div className="flex items-center gap-2 px-2 py-1">
          <Shield className="h-5 w-5 text-destructive" />
          <span className="text-xs font-bold text-destructive uppercase tracking-widest">Admin Control</span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {adminNavItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all w-full",
                isActive
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t space-y-4">
        <div className="flex items-center justify-between px-4">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-tight">Theme</span>
          <ThemeToggle />
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 w-full transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Log Out
        </button>
      </div>
    </aside>
  )
}
