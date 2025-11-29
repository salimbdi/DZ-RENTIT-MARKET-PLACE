import { Link } from "react-router-dom"
import logo from "../assets/logo.png"
import styles from "./Footer.module.css"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <Link to="/" className={styles.footerLogo}>
            <img src={logo || "/placeholder.svg"} alt="Logo" className={styles.logoImg} />
          </Link>
          <p className={styles.description}>Unlock a world of possibilities — rent anything, anytime.</p>
        </div>

        <div className={styles.footerSection}>
          <h4>Quick Links</h4>
          <ul className={styles.links}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/signup">Get Started</Link>
            </li>
            <li>
              <Link to="/login">Sign In</Link>
            </li>
          </ul>
        </div>

        <div className={styles.footerSection}>
          <h4>Support</h4>
          <ul className={styles.links}>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <li>
              <a href="#help">Help Center</a>
            </li>
            <li>
              <a href="#privacy">Privacy Policy</a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; 2025 RentIt. All rights reserved.</p>
      </div>
    </footer>
  )
}
