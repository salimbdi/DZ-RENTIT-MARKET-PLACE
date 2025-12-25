"use client";

import { MapPin, Mail, Phone } from "lucide-react";
import { PageName } from "../types";

interface FooterProps {
  onNavigate: (page: PageName) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-[#920492] to-[#4d104d] text-white pt-15 pb-7 px-5">
      <div
        className="
          max-w-[1200px] mx-auto
          grid grid-cols-[1.5fr_repeat(3,1fr)] gap-10
          mb-10
          md:grid-cols-2 md:gap-7
          sm:grid-cols-1
        "
      >
        {/* Brand Section */}
        <div className="flex flex-col gap-4 md:col-span-2">
          <div
            className="cursor-pointer"
            onClick={() => onNavigate("home")}
          >
            <img
              src="/logo o.svg"
              alt="Dz-RentIT"
              className="h-20 w-auto"
            />
          </div>
          <p className="text-[13px] leading-[1.6] text-white/90 max-w-[220px]">
            Smart peer-to-peer item sharing and renting for owners and renters
            across Algeria
          </p>
          <div className="flex flex-col gap-2">
            <p className="flex items-center gap-2 text-[13px] text-white/90">
              <MapPin size={14} />
              Algiers, Algeria
            </p>
            <p className="flex items-center gap-2 text-[13px] text-white/90">
              <Mail size={14} />
              contact@rent-it.dz
            </p>
            <p className="flex items-center gap-2 text-[13px] text-white/90">
              <Phone size={14} />
              +213 (0) 21 xx xx xx
            </p>
          </div>
        </div>

        {/* Solutions Section */}
        <div className="text-left">
          <h4 className="text-lg font-semibold mb-5 text-yellow-400">Solutions</h4>
          <ul className="list-none p-0 m-0">
            <li className="mb-3">
              <a
                href="#rent-items"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Rent Items
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#share-belongings"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Share Belongings
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#passive-income"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Flexible Booking
              </a>
            </li>
          </ul>
        </div>

        {/* Platform Section */}
        <div className="text-left">
          <h4 className="text-lg font-semibold mb-5 text-yellow-400">Platform</h4>
          <ul className="list-none p-0 m-0">
            <li className="mb-3">
              <a
                href="#dashboard"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Dashboard
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#availability"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Availability
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#item-managers"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Item Management
              </a>
            </li>
          </ul>
        </div>

        {/* Company Section */}
        <div className="text-left">
          <h4 className="text-lg font-semibold mb-5 text-yellow-400">Company</h4>
          <ul className="list-none p-0 m-0">
            <li className="mb-3">
              <a
                href="#about-us"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                About Us
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#our-vision"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Our Vision
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#careers"
                className="text-white/90 text-sm no-underline hover:text-white transition-colors duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        className="
          border-t border-white/20
          pt-6
          max-w-[1200px] mx-auto
          flex justify-between items-center
          sm:flex-col sm:gap-4 sm:text-center
        "
      >
        <p className="text-white/90 text-sm">@2025 Dz-RentIT All rights reserved</p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Security"].map((text) => (
            <span
              key={text}
              className="text-white/90 text-sm cursor-pointer hover:text-white"
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
