"use client";

import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

export default function Header() {
  const [show, setShow] = useState(true);
  const lastScrollY = useRef(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const THRESHOLD = 10;

    const onScroll = () => {
      const currentY = window.scrollY || window.pageYOffset;
      const diff = Math.abs(currentY - lastScrollY.current);
      if (diff < THRESHOLD) return;

      if (currentY > lastScrollY.current && currentY > 80) {
        setShow(false);
      } else {
        setShow(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${show ? styles.show : styles.hide}`}>
      <Link to="/" className={styles.logo}>
        <img src="/logo_w.svg" alt="Rent It Logo" className={styles.logoImg} />
      </Link>

      <div
        className={styles.hamburger}
        onClick={() => setMenuOpen((s) => !s)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setMenuOpen((s) => !s);
        }}
      >
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
        <div className={styles.bar}></div>
      </div>

      <nav className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Market Place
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
            Sign In
          </Link>
          <Link to="/signup" className={styles.navBtnPrimary} onClick={() => setMenuOpen(false)}>
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
}
