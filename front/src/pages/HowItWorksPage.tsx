"use client"

import styles from "../styles/info-pages.module.css"

interface HowItWorksPageProps {
  onNavigate: (page: string) => void
}

interface Step {
  number: string
  title: string
  description: string
}

export default function HowItWorksPage({ onNavigate }: HowItWorksPageProps) {
  const steps: Step[] = [
    {
      number: "1",
      title: "Find what you need",
      description:
        "Search for items in your area. Browse categories or use the search bar to find exactly what you're looking for.",
    },
    {
      number: "2",
      title: "Contact the owner",
      description: "Send a message to the owner to arrange the rental details, dates, and pickup location.",
    },
    {
      number: "3",
      title: "Rent & enjoy",
      description: "Meet up, inspect the item, and complete the rental. Pay securely through our platform.",
    },
    {
      number: "4",
      title: "Return & review",
      description: "Return the item on time and leave a review to help the community.",
    },
  ]

  return (
    <div className={styles.pageContainer}>
      <button className={styles.backButton} onClick={() => onNavigate("home")}>
        ← Back to Home
      </button>

      <div className={styles.heroSection}>
        <h1 className={styles.pageTitle}>How Dz_RentIT Works</h1>
        <p className={styles.pageSubtitle}>
          Renting has never been easier. Follow these simple steps to start borrowing or lending items in your
          community.
        </p>
      </div>

      <div className={styles.stepsGrid}>
        {steps.map((step) => (
          <div key={step.number} className={styles.stepCard}>
            <div className={styles.stepNumber}>{step.number}</div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDescription}>{step.description}</p>
          </div>
        ))}
      </div>

      <div className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Ready to get started?</h2>
        <div className={styles.ctaButtons}>
          <button className={styles.primaryBtn} onClick={() => onNavigate("home")}>
            Browse Items
          </button>
          <button className={styles.secondaryBtn} onClick={() => onNavigate("signup")}>
            Create Account
          </button>
        </div>
      </div>
    </div>
  )
}
