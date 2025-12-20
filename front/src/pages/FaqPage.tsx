"use client"

import { useState } from "react"
import styles from "../styles/info-pages.module.css"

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
    <div className={styles.pageContainer}>
      <button className={styles.backButton} onClick={() => onNavigate("home")}>
        ← Back to Home
      </button>

      <div className={styles.heroSection}>
        <h1 className={styles.pageTitle}>Frequently Asked Questions</h1>
        <p className={styles.pageSubtitle}>Find answers to common questions about using Dz_RentIT.</p>
      </div>

      <div className={styles.faqList}>
        {faqs.map((faq, index) => (
          <div key={index} className={`${styles.faqItem} ${openIndex === index ? styles.faqOpen : ""}`}>
            <button className={styles.faqQuestion} onClick={() => setOpenIndex(openIndex === index ? null : index)}>
              <span>{faq.question}</span>
              <span className={styles.faqToggle}>{openIndex === index ? "−" : "+"}</span>
            </button>
            {openIndex === index && <div className={styles.faqAnswer}>{faq.answer}</div>}
          </div>
        ))}
      </div>

      <div className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Still have questions?</h2>
        <button className={styles.primaryBtn} onClick={() => onNavigate("contact")}>
          Contact Us
        </button>
      </div>
    </div>
  )
}
