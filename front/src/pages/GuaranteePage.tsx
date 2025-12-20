"use client"

import styles from "../styles/info-pages.module.css"

interface GuaranteePageProps {
  onNavigate: (page: string) => void
}

interface Guarantee {
  icon: string
  title: string
  description: string
}

export default function GuaranteePage({ onNavigate }: GuaranteePageProps) {
  const guarantees: Guarantee[] = [
    {
      icon: "🛡️",
      title: "Full Protection",
      description:
        "Every rental is covered by our comprehensive protection plan. If something goes wrong, we've got you covered.",
    },
    {
      icon: "✓",
      title: "Verified Users",
      description:
        "All users on Dz_RentIT are verified. We check identities to ensure a safe and trustworthy community.",
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      description: "Your money is safe with us. Payments are held securely until the rental is complete.",
    },
    {
      icon: "🎧",
      title: "24/7 Support",
      description: "Our support team is available around the clock to help resolve any issues that may arise.",
    },
  ]

  return (
    <div className={styles.pageContainer}>
      <button className={styles.backButton} onClick={() => onNavigate("home")}>
        ← Back to Home
      </button>

      <div className={styles.heroSection}>
        <h1 className={styles.pageTitle}>Our Guarantee</h1>
        <p className={styles.pageSubtitle}>
          At Dz_RentIT, we prioritize your safety and satisfaction. Here's how we protect both renters and owners.
        </p>
      </div>

      <div className={styles.guaranteeGrid}>
        {guarantees.map((item, index) => (
          <div key={index} className={styles.guaranteeCard}>
            <div className={styles.guaranteeIcon}>{item.icon}</div>
            <h3 className={styles.guaranteeTitle}>{item.title}</h3>
            <p className={styles.guaranteeDescription}>{item.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.infoBox}>
        <h3>How does the protection work?</h3>
        <p>
          When you rent an item through Dz_RentIT, both parties are automatically covered by our protection policy. This
          includes damage protection up to the item's value and liability coverage for accidents during the rental
          period.
        </p>
      </div>
    </div>
  )
}
