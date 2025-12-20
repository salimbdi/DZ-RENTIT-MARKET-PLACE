"use client"

import styles from "../styles/toplist.module.css"

export default function TopList() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <img src="/cup.png" alt="Cup Icon" className={styles.logoImg} />
        </div>

        <h2 className={styles.title}>Top list 2024</h2>
        <p className={styles.text}>
          Are you unsure about what you can actually rent out on a platform where you can rent (almost) anything?
        </p>
        <p className={styles.text}>
          Let yourself be inspired by the list of the most rented products on Dz_RentIT last year.
        </p>
        <p className={styles.text}>The list includes old, well-known products as well as entirely new categories.</p>
      </div>
    </section>
  )
}
