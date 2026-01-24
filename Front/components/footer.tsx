import Link from 'next/link'
import { Logo } from '@/components/logo'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Logo className="brightness-0 invert" />
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Smart, secure rentals for owners and renters across Algeria
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                <span>Algiers, Algeria</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                <a href="mailto:contact@dzrentit.dz" className="hover:underline">
                  contact@dzrentit.dz
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                <a href="tel:+213023212323" className="hover:underline">
                  +213 (0) 23 21 23 23
                </a>
              </div>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Rent Items
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Post Listings
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Flexible Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Platform</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Community
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Item Management
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Our Vision
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/80">
            &copy;2025 Dz-RentIT All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/"
              className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/"
              className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
