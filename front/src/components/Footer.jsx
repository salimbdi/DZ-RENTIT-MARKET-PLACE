import { Link } from "react-router-dom"
import styles from "./Footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <Link to="/" className={styles.footerLogo}>
            <img src="/logo_w.svg" alt="Rent It Logo" className={styles.logoImg} />
          </Link>
          <p className={styles.description}>
            Smart peer-to-peer item sharing and renting for owners and renters across Algeria.
          </p>
        </div>

        <div className={styles.footerSection}>
          <h4>Solutions</h4>
          <ul className={styles.links}>
            <li>
              <Link to="/">Rent Items</Link>
            </li>
            <li>
              <Link to="/signup">Share Belongings</Link>
            </li>
            <li>
              <Link to="/">Flexible Booking</Link>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h4>Platform</h4>
          <ul className={styles.links}>
            <li>
              <a href="#dashboard">Dashboard</a>
            </li>
            <li>
              <a href="#availability">Availability</a>
            </li>
            <li>
              <a href="#management">Item Management</a>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h4>Company</h4>
          <ul className={styles.links}>
            <li>
              <Link to="/">About Us</Link>
            </li>
            <li>
              <Link to="/">Our Vision</Link>
            </li>
            <li>
              <Link to="/">Contact</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; 2025 Dz-Rent it All rights reserved.</p>
        <div>
          <a href="#privacy" style={{ color: "#b0b8c0", marginRight: "20px", textDecoration: "none" }}>
            Privacy
          </a>
          <a href="#terms" style={{ color: "#b0b8c0", marginRight: "20px", textDecoration: "none" }}>
            Terms
          </a>
          <a href="#security" style={{ color: "#b0b8c0", textDecoration: "none" }}>
            Security
          </a>
        </div>
      </div>
    </footer>
  )
}
