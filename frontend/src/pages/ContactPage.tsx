"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import styles from "../styles/info-pages.module.css"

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
    <div className={styles.pageContainer}>
      <button className={styles.backButton} onClick={() => onNavigate("home")}>
        ← Back to Home
      </button>

      <div className={styles.heroSection}>
        <h1 className={styles.pageTitle}>Contact Us</h1>
        <p className={styles.pageSubtitle}>Have a question or feedback? We'd love to hear from you.</p>
      </div>

      <div className={styles.contactGrid}>
        <div className={styles.contactInfo}>
          <div className={styles.contactItem}>
            <div className={styles.contactIconContainer}>
              <div className={styles.contactIcon}>📍</div>
            </div>
            <div>
              <h4>Address</h4>
              <p>Algiers, Algeria</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.contactIconContainer}>
              <div className={styles.contactIcon}>📧</div>
            </div>
            <div>
              <h4>Email</h4>
              <p>contact@rent-it.dz</p>
            </div>
          </div>
          <div className={styles.contactItem}>
            <div className={styles.contactIconContainer}>
              <div className={styles.contactIcon}>📞</div>
            </div>
            <div>
              <h4>Phone</h4>
              <p>+213 (0) 21 xx xx xx</p>
            </div>
          </div>
        </div>

        <form className={styles.contactForm} onSubmit={handleSubmit}>
          <div className={styles.formRow}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className={styles.formInput}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className={styles.formInput}
              required
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            className={styles.formInput}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className={styles.formTextarea}
            rows={5}
            required
          />
          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}
