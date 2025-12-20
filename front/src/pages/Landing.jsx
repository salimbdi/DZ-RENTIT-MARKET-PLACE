import { Link } from "react-router-dom"
import styles from "./Landing.module.css"

export default function Landing() {
  const categories = [
    { name: "Photography", icon: "📷", items: "234 items" },
    { name: "Vehicles", icon: "🚗", items: "156 items" },
    { name: "Camping", icon: "⛺", items: "89 items" },
    { name: "Sports", icon: "⚽", items: "312 items" },
    { name: "Electronics", icon: "💻", items: "445 items" },
    { name: "Tools", icon: "🔧", items: "178 items" },
  ]

  return (
    <div className={styles.landing}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Rent anything, anytime</h1>
          <p className={styles.heroSubtitle}>
            Unlock a world of possibilities. Connect with owners and renters seamlessly to rent anything you need,
            whenever you need it.
          </p>
          <div className={styles.heroButtons}>
            <Link to="./SignupPage.tsx" className={styles.btnPrimary}>
              Get Started
            </Link>
            <Link to="/login" className={styles.btnSecondary}>
              Explore More
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <h2>How It Works</h2>
        <div className={styles.stepsGrid}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <h3>Create Account</h3>
            <p>Sign up and set up your profile in minutes</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <h3>Browse Items</h3>
            <p>Explore thousands of items available to rent</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <h3>Rent & Enjoy</h3>
            <p>Rent anything instantly and enjoy hassle-free experience</p>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className={styles.categories}>
        <h2>Featured Categories</h2>
        <p className={styles.categoriesSubtitle}>
          Discover items across popular categories. Whatever you need, we have got you covered.
        </p>
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <div key={category.name} className={styles.categoryCard}>
              <div className={styles.categoryIcon}>{category.icon}</div>
              <h3>{category.name}</h3>
              <p className={styles.itemCount}>{category.items}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <h2>What Our Users Say</h2>
        <div className={styles.testimonialCard}>
          <p className={styles.testimonialText}>"Unlock a world of possibilities — rent anything, anytime."</p>
          <div className={styles.testimonialAuthor}>
            <div className={styles.authorAvatar}>EM</div>
            <div>
              <p className={styles.authorName}>Elon Musk</p>
              <p className={styles.authorRole}>Communication Manager</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
