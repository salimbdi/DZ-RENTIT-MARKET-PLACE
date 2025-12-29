"use client"

interface GuaranteePageProps {
  onNavigate: (page: string) => void
}

interface Guarantee {
  icon: string
  title: string
  description: string
}

export default function GuaranteePage({ onNavigate }: GuaranteePageProps) {
  const guarantees: Guarantee[] = [
    {
      icon: "🛡️",
      title: "Full Protection",
      description:
        "Every rental is covered by our comprehensive protection plan. If something goes wrong, we've got you covered.",
    },
    {
      icon: "✓",
      title: "Verified Users",
      description:
        "All users on Dz_RentIT are verified. We check identities to ensure a safe and trustworthy community.",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      description: "Your money is safe with us. Payments are held securely until the rental is complete.",
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      description: "Our support team is available around the clock to help resolve any issues that may arise.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-10 px-5 max-w-[1200px] mx-auto">
      {/* Back Button */}
      <button 
        className="flex items-center gap-1.5 bg-transparent border-none text-[#7c3aed] text-sm font-medium cursor-pointer mb-8 p-2 hover:opacity-70 transition-opacity"
        onClick={() => (window.location.href = "/")}
      >
        <span>←</span> Back to Home
      </button>

      {/* Hero Section */}
      <div className="text-center mb-16 p-10 bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] rounded-[24px] text-white shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Our Guarantee
        </h1>
        <p className="text-lg text-white/95 max-w-[600px] mx-auto leading-relaxed">
          At Dz_RentIT, we prioritize your safety and satisfaction. Here's how we protect both renters and owners.
        </p>
      </div>

      {/* Guarantee Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-12">
        {guarantees.map((item, index) => (
          <div 
            key={index} 
            className="group bg-white rounded-[20px] p-9 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_40px_rgba(124,58,237,0.2)] border-2 border-transparent hover:border-[#7c3aed]"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-white rounded-full flex items-center justify-center text-4xl mx-auto mb-5 shadow-[0_6px_20px_rgba(124,58,237,0.3)]">
              {item.icon}
            </div>
            <h3 className="text-[22px] font-semibold text-[#1a1a1a] mb-3">
              {item.title}
            </h3>
            <p className="text-[15px] text-[#666] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {/* Info Box */}
      <div className="bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-white rounded-[20px] p-10 shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
        <h3 className="text-2xl font-semibold mb-4">
          How does the protection work?
        </h3>
        <p className="text-[15px] leading-[1.8] opacity-95">
          When you rent an item through Dz_RentIT, both parties are automatically covered by our protection policy. This
          includes damage protection up to the item's value and liability coverage for accidents during the rental
          period.
        </p>
      </div>
    </div>
  )
}
