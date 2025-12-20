"use client"

import { Check, BadgeCheck, Euro, Bike, Handshake, Leaf } from "lucide-react"
import styles from "../styles/features.module.css"
import type { ReactNode } from "react"

interface Feature {
  icon: ReactNode
  title: string
  description: string
}

export default function Features() {
  const features: Feature[] = [
    {
      icon: <Check className="w-8 h-8" strokeWidth={2.5} />,
      title: "Everything is guaranteed",
      description: "A protection for both the person who rents and the person who rents out.",
    },
    {
      icon: <BadgeCheck className="w-8 h-8" strokeWidth={2.5} />,
      title: "Everyone is verified",
      description: "Dz_RentIT is safe. Everyone is verified.",
    },
    {
      icon: <Euro className="w-8 h-8" strokeWidth={2.5} />,
      title: "Cheaper than buying",
      description: "It is often 60% cheaper to rent through Dz_RentIT than a company.",
    },
    {
      icon: <Bike className="w-8 h-8" strokeWidth={2.5} />,
      title: "Rent in your area",
      description: "You can usually rent something closer to you than the nearest store.",
    },
    {
      icon: <Handshake className="w-8 h-8" strokeWidth={2.5} />,
      title: "Hours that suit you",
      description: "Before and after work and weekends work best—just as it should be.",
    },
    {
      icon: <Leaf className="w-8 h-8" strokeWidth={2.5} />,
      title: "Good for the Environment",
      description: "The more things gets used—the better.",
    },
  ]

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {features.map((feature, idx) => (
          <div key={idx} className={styles.card}>
            <div className={styles.iconWrapper}>
              <span className={styles.icon}>{feature.icon}</span>
            </div>
            <h3 className={styles.title}>{feature.title}</h3>
            <p className={styles.description}>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
