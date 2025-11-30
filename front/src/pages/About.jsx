"use client"
import styles from "./About.module.css"

export default function About() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.headerSpacer}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>About RentIt</h1>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Mission</h2>
            <p className={styles.text}>
              At RentIt, we believe in making sharing easy, affordable, and accessible to everyone. Our platform
              empowers individuals to rent and share belongings with their community, promoting sustainability and
              building stronger connections.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>What We Do</h2>
            <p className={styles.text}>
              RentIt connects people who want to share belongings with those who need them. Whether it's tools,
              equipment, or items you rarely use, our platform makes it simple to earn extra income while helping others
              save money and reduce waste.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Our Values</h2>
            <div className={styles.valuesList}>
              <div className={styles.valueItem}>
                <h3>Trust</h3>
                <p>We prioritize safety and transparency in every transaction</p>
              </div>
              <div className={styles.valueItem}>
                <h3>Sustainability</h3>
                <p>We promote conscious consumption and reduce environmental impact</p>
              </div>
              <div className={styles.valueItem}>
                <h3>Community</h3>
                <p>We build meaningful connections between neighbors and friends</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Why Choose RentIt?</h2>
            <ul className={styles.list}>
              <li>Easy-to-use platform for renters and owners</li>
              <li>Secure payment and dispute resolution system</li>
              <li>Wide variety of items available to rent</li>
              <li>Flexible rental periods that work for you</li>
              <li>Support for sustainable living practices</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
