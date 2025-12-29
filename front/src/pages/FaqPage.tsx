"use client"

import { useState } from "react"

interface FaqPageProps {
  onNavigate: (page: string) => void
}

interface Faq {
  question: string
  answer: string
}

export default function FaqPage({ onNavigate }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs: Faq[] = [
    {
      question: "How do I rent an item?",
      answer:
        "Simply search for the item you need, contact the owner, agree on the rental terms, and complete the payment through our secure platform.",
    },
    {
      question: "How do I list my items for rent?",
      answer:
        "Create an account, click 'Create listing', add photos and description of your item, set your price, and publish. It's that easy!",
    },
    {
      question: "Is my item protected while being rented?",
      answer:
        "Yes! All items rented through Dz_RentIT are covered by our protection guarantee. If damage occurs, you'll be compensated.",
    },
    {
      question: "How do payments work?",
      answer:
        "Payments are processed securely through our platform. The renter pays upfront, and the owner receives payment after the rental is complete.",
    },
    {
      question: "What if the item is damaged?",
      answer:
        "Report any damage through the app immediately. Our team will review the case and process compensation according to our protection policy.",
    },
    {
      question: "Can I cancel a rental?",
      answer:
        "Yes, cancellations are possible. The refund amount depends on how close to the rental date you cancel. Check our cancellation policy for details.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can reach our support team via the Contact page, email at contact@rent-it.dz, or through the in-app chat feature.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 py-10 px-5 max-w-[1200px] mx-auto">
      {/* Back Button */}
      <button 
        className="flex items-center gap-2 bg-transparent border-none text-purple-600 text-sm font-medium cursor-pointer mb-8 p-2 hover:opacity-70 transition-opacity"
        onClick={() => (window.location.href = "/")}
      >
        <span>←</span> Back to Home
      </button>

      {/* Hero Section */}
      <div className="text-center mb-16 p-10 bg-gradient-to-br from-purple-600 to-purple-800 rounded-[24px] color-white shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-md">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-white/95 max-w-[600px] mx-auto leading-relaxed">
          Find answers to common questions about using Dz_RentIT.
        </p>
      </div>

      {/* FAQ List */}
      <div className="max-w-[900px] mx-auto mb-12">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`bg-white rounded-2xl mb-4 overflow-hidden shadow-sm border-2 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(124,58,237,0.15)] ${
              openIndex === index ? "border-purple-600 shadow-[0_4px_20px_rgba(124,58,237,0.2)]" : "border-transparent"
            }`}
          >
            <button 
              className="w-full p-6 md:px-7 flex justify-between items-center bg-transparent border-none cursor-pointer text-left transition-colors group"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="text-lg font-semibold text-gray-900 group-hover:text-purple-600">
                {faq.question}
              </span>
              <span className="text-3xl text-purple-600 font-light min-w-[28px] text-center">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>
            
            {openIndex === index && (
              <div className="px-7 pb-6 text-base text-gray-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="text-center p-10 md:py-14 bg-white rounded-[24px] shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">
          Still have questions?
        </h2>
        <button 
          className="bg-gradient-to-r from-purple-600 to-purple-800 text-white border-none py-4 px-10 rounded-full text-base font-bold cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_25px_rgba(124,58,237,0.4)] shadow-[0_4px_15px_rgba(124,58,237,0.3)] active:scale-95"
          onClick={() => onNavigate("contact")}
        >
          Contact Us
        </button>
      </div>
    </div>
  )
}
