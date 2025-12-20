"use client"

import { MapPin, Mail, Phone } from "lucide-react"
import styles from "../styles/footer.module.css"

interface FooterProps {
  onNavigate: (page: string) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandSection}>
          <div className={styles.logoContainer} onClick={() => onNavigate("home")}>
            <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logoSvg} />
          </div>
          <p className={styles.tagline}>
            Smart peer-to-peer item sharing and renting for owners and renters across Algeria
          </p>
          <div className={styles.contactInfo}>
            <p>
              <MapPin size={14} /> Algiers, Algeria
            </p>
            <p>
              <Mail size={14} /> contact@rent-it.dz
            </p>
            <p>
              <Phone size={14} /> +213 (0) 21 xx xx xx
            </p>
          </div>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Solutions</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <a href="#rent-items" className={styles.link}>
                Rent Items
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#share-belongings" className={styles.link}>
                Share Belongings
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#passive-income" className={styles.link}>
                Flexible Booking
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Platform</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <a href="#dashboard" className={styles.link}>
                Dashboard
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#availability" className={styles.link}>
                Availability
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#item-managers" className={styles.link}>
                Item Management
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h4 className={styles.sectionTitle}>Company</h4>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <a href="#about-us" className={styles.link}>
                About Us
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#our-vision" className={styles.link}>
                Our Vision
              </a>
            </li>
            <li className={styles.listItem}>
              <a href="#careers" className={styles.link}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copyright}>@2025 Dz-RentIT All rights reserved</p>
        <div className={styles.bottomLinks}>
          <span>Privacy</span>
          <span>Terms</span>
          <span>Security</span>
        </div>
      </div>
    </footer>
  )
}
