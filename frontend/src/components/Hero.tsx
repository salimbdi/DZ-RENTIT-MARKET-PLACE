"use client"

import styles from "../styles/hero.module.css"

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>Borrow instead of buying</h1>
        <p className={styles.subtitle}>
          The trusted platform to borrow the things you need and make money from the things you own.
        </p>

        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>🔍</span>
          <input type="text" placeholder="Search for what you want to rent" className={styles.searchInput} />
          <button className={styles.searchBtn}>Search</button>
        </div>

        <div className={styles.filters}>
          <div className={styles.filterItem}>
            <span className={styles.filterIcon}>
              <img src="/icons/location_on.svg" alt="location" />
            </span>
            <span>Set location</span>
            <span className={styles.filterChange}>(change)</span>
          </div>
          <div className={styles.filterItem}>
            <span className={styles.filterIcon}>
              <img src="/icons/Calendar.svg" alt="calendar" />
            </span>
            <span>Select Date</span>
            <span className={styles.filterChange}>(change)</span>
          </div>
        </div>
      </div>
    </section>
  )
}
