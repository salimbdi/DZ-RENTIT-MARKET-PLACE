"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Globe, MoreHorizontal } from "lucide-react"
import { usePathname } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()

  // Hide navbar on auth pages as per the designs (they have full-screen backgrounds)
  if (pathname === "/login" || pathname === "/signup") return null

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-transparent transition-all hover:bg-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-10 h-10 bg-[#f49c21] rounded-lg rotate-45 shadow-lg">
            <span className="text-white font-bold text-2xl -rotate-45">R</span>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-xl tracking-tight">
              Dz-<span className="text-[#f49c21]">RentIT</span>
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
          <Link href="/how-it-works" className="hover:text-white">
            How Dz_RentIT works
          </Link>
          <Link href="/guarantee" className="hover:text-white">
            Guarantee
          </Link>
          <Link href="/faq" className="hover:text-white">
            FAQ's
          </Link>
          <Link href="/contact" className="hover:text-white">
            Contact
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 gap-2">
          <Globe className="size-4" />
          <span>GB</span>
        </Button>
        <Link href="/signup">
          <Button className="bg-[#69cc80] hover:bg-[#5bb872] text-white border-none rounded-full px-6">
            Create account
          </Button>
        </Link>
        <Link href="/login">
          <Button
            variant="outline"
            className="text-white border-white/40 hover:bg-white/10 rounded-full px-6 bg-transparent"
          >
            Log in
          </Button>
        </Link>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 rounded-full">
          <MoreHorizontal className="size-5" />
        </Button>
      </div>
    </nav>
  )
}
