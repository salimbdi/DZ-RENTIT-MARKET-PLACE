"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"

interface ContactPageProps {
  onNavigate: (page: string) => void
}

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert("Thank you for your message! We'll get back to you soon.")
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="min-h-screen max-w-[1200px] mx-auto px-5 py-10 bg-gradient-to-br from-gray-50 to-gray-200">
      {/* Back Button */}
      <button
        onClick={() => (window.location.href = "/")}
        className="flex items-center gap-2 text-sm font-medium text-violet-600 mb-8 hover:opacity-70 transition"
      >
        ← Back to Home
      </button>

      {/* Hero */}
      <div className="text-center mb-16 px-5 py-10 rounded-3xl bg-gradient-to-br from-violet-600 to-violet-700 text-white shadow-[0_10px_40px_rgba(124,58,237,0.3)]">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow">
          Contact Us
        </h1>
        <p className="text-lg max-w-xl mx-auto leading-relaxed opacity-95">
          Have a question or feedback? We'd love to hear from you.
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 max-w-[1000px] mx-auto">
        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          {[
            { icon: "📍", title: "Address", value: "Algiers, Algeria" },
            { icon: "📧", title: "Email", value: "contact@rent-it.dz" },
            { icon: "📞", title: "Phone", value: "+213 (0) 21 xx xx xx" },
          ].map((item, index) => (
            <div
              key={index}
              className="flex gap-5 items-start p-6 bg-white rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-[0_6px_25px_rgba(124,58,237,0.15)]"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-violet-700 flex items-center justify-center text-2xl shadow-md shrink-0">
                {item.icon}
              </div>
              <div>
                <h4 className="text-base font-semibold text-gray-900 mb-1">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 bg-white p-10 rounded-2xl shadow-lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="px-5 py-4 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-5 py-4 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10"
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="px-5 py-4 rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={5}
            required
            className="px-5 py-4 min-h-[140px] resize-y rounded-xl border-2 border-gray-200 text-sm focus:outline-none focus:border-violet-600 focus:ring-2 focus:ring-violet-600/10"
          />

          <button
            type="submit"
            className="mt-2 px-8 py-4 rounded-xl bg-gradient-to-br from-violet-600 to-violet-700 text-white text-base font-semibold shadow-md transition hover:-translate-y-1 hover:shadow-[0_6px_25px_rgba(124,58,237,0.4)]"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
