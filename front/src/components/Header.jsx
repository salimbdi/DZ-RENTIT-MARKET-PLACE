"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import logo from "../assets/logo.png"
import styles from "./Header.module.css"

export default function Header() {
  const [show, setShow] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const controlHeader = () => {
    if (window.scrollY > lastScrollY) {
      setShow(false) // Scroll down → hide
    } else {
      setShow(true) // Scroll up → show
    }
    setLastScrollY(window.scrollY)
  }

  useEffect(() => {
    window.addEventListener("scroll", controlHeader)
    return () => window.removeEventListener("scroll", controlHeader)
  }, [lastScrollY])

  return (
    <header className={`${styles.header} ${show ? styles.show : styles.hide}`}>
      <Link to="/" className={styles.logo}>
        <img src={logo || "/placeholder.svg"} alt="Logo" className={styles.logoImg} />
      </Link>

      <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
      </div>

      <nav className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link to="/about" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link to="/contact" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>

        <div className={styles.navActions}>
          <Link to="/login" className={styles.navBtn} onClick={() => setMenuOpen(false)}>
            Login
          </Link>
          <Link to="/signup" className={styles.navBtnPrimary} onClick={() => setMenuOpen(false)}>
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  )
}
