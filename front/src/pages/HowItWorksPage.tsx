"use client"

import { ArrowLeft } from "lucide-react" // Import ArrowLeft icon

interface HowItWorksPageProps {
  onNavigate: (page: string) => void
}

interface Step {
  number: string
  title: string
  description: string
}

export default function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  const steps: Step[] = [
    {
      number: "1",
      title: "Find what you need",
      description:
        "Search for items in your area. Browse categories or use the search bar to find exactly what you're looking for.",
    },
    {
      number: "2",
      title: "Contact the owner",
      description: "Send a message to the owner to arrange the rental details, dates, and pickup location.",
    },
    {
      number: "3",
      title: "Rent & enjoy",
      description: "Meet up, inspect the item, and complete the rental. Pay securely through our platform.",
    },
    {
      number: "4",
      title: "Return & review",
      description: "Return the item on time and leave a review to help the community.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef] py-10 px-5 max-w-[1200px] mx-auto">
      {/* Back Button */}
      <button
        className="group flex items-center gap-2 text-[#7c3aed] hover:text-[#6d28d9] text-sm font-semibold mb-8 p-2 transition-all duration-200 hover:gap-3"
        onClick={() => (window.location.href = "/")}
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </button>

      {/* Hero Section */}
      <div className="text-center mb-16 p-10 bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] rounded-[24px] text-white shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">How Dz_RentIT Works</h1>
        <p className="text-lg text-white/95 max-w-[600px] mx-auto leading-relaxed">
          Renting has never been easier. Follow these simple steps to start borrowing or lending items in your
          community.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] mb-16">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-[20px] p-9 text-center shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_40px_rgba(124,58,237,0.2)] border-2 border-transparent hover:border-[#7c3aed]"
          >
            <div className="w-[70px] h-[70px] bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] text-white rounded-full flex items-center justify-center text-[28px] font-bold mx-auto mb-5 shadow-[0_6px_20px_rgba(124,58,237,0.3)]">
              {step.number}
            </div>
            <h3 className="text-[22px] font-semibold text-[#1a1a1a] mb-3">{step.title}</h3>
            <p className="text-[15px] text-[#666] leading-[1.7]">{step.description}</p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="text-center p-[60px_20px] bg-white rounded-[24px] shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
        <h2 className="text-[28px] font-semibold text-[#1a1a1a] mb-8">Ready to get started?</h2>
        <div className="flex gap-5 justify-center flex-wrap max-sm:flex-col max-sm:items-stretch">
          <button
            className="bg-gradient-to-r from-[#7c3aed] to-[#6d28d9] text-white border-none py-4 px-10 rounded-full text-base font-bold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(124,58,237,0.4)] shadow-[0_4px_15px_rgba(124,58,237,0.3)] active:scale-95"
            onClick={() => onNavigate("home")}
          >
            Browse Items
          </button>
          <button
            className="bg-white text-[#7c3aed] border-2 border-[#7c3aed] py-4 px-10 rounded-full text-base font-bold cursor-pointer transition-all hover:bg-[#7c3aed] hover:text-white hover:shadow-[0_4px_15px_rgba(124,58,237,0.3)] active:scale-95"
            onClick={() => onNavigate("signup")}
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  )
}