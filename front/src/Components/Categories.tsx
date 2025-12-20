"use client"

import styles from "../styles/categories.module.css"

export default function Categories() {
  const mainCategories: string[] = ["All categories", "Film & Photography"]
  const subCategories: string[] = [
    "Carpet & Upholstery Cleaners",
    "Projector",
    "Party Lights",
    "Smoke Machine",
    "Laptops",
    "Mobile Phones",
    "Keyboard",
    "Power Station",
    "Pressure Washer",
    "Folding Chairs",
    "Clothes Rack",
    "Cable reels and Electric Cable",
    "TV",
    "Bass Guitar",
    "Circular Saw",
  ]

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Or browse our most popular categories...</h2>

        <div className={styles.mainCategories}>
          {mainCategories.map((cat, idx) => (
            <button
              key={idx}
              className={`${styles.mainBtn} ${idx === 0 ? styles.mainBtnActive : styles.mainBtnInactive}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.subCategories}>
          {subCategories.map((cat, idx) => (
            <button key={idx} className={styles.tag}>
              {cat}
            </button>
          ))}
        </div>

        <button className={styles.btnOverview}>Go to category overview</button>
      </div>
    </section>
  )
}
