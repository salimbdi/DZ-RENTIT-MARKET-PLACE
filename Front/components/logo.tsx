import Link from "next/link"

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className || ""}`}>
      <div className="relative flex items-center justify-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path d="M24 4L40 12V24C40 33.941 33.284 42 24 44C14.716 42 8 33.941 8 24V12L24 4Z" fill="#FF8A00" />
          <path d="M24 12L16 20H20V32H28V20H32L24 12Z" fill="white" fillOpacity="0.9" />
          {/* Subtle checkmark/V shape at the bottom of the shield as seen in image */}
          <path d="M20 36L24 39L28 36" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex flex-col -gap-1">
        <div className="flex items-baseline">
          <span className="text-xl font-bold text-[#FF8A00]">Dz</span>
          <span className="text-xl font-bold text-white">-</span>
          <span className="text-xl font-bold text-[#FF8A00]">Rent</span>
          <span className="text-xl font-bold text-white">IT</span>
        </div>
      </div>
    </Link>
  )
}
