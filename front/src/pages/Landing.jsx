import { Link } from "react-router-dom"
import styles from "./Landing.module.css"

export default function Landing() {
  return (
    <div className={styles.landing}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Rent Anything, <span className={styles.highlight}>Anytime</span>
          </h1>
          <p className={styles.heroSubtitle}>
            The trusted platform to borrow the things you need and make money from the things you own.
          </p>
          <div className={styles.heroSearch}>
            <input type="text" placeholder="Search For Items ....." className={styles.searchInput} />
            <button className={styles.browseBtn}>Browse Items</button>
          </div>
        </div>
      </section>

      {/* About Section - Three Pillars */}
      <section className={styles.about}>
        <h2 className={styles.aboutTitle}>DZ-RentIt — Rent, Share, Optimize</h2>
        <p className={styles.aboutSubtitle}>
          DZ-RentIt is one of the innovative platforms created to modernize peer-to-peer item renting and improve how
          personal belongings are used and shared
        </p>
        <p className={styles.aboutText}>
          This project focuses on transforming peer-to-peer renting through three essential pillars:
        </p>

        <div className={styles.pillarsGrid}>
  <div className={styles.pillar}>
    <div className={styles.pillarIcon}>
      <img src="p1.png" alt="Our Vision" className={styles.pillarImg} />
    </div>
    <h3 className={styles.pillarTitle}>Our Vision</h3>
    <p className={styles.pillarText}>
      Creating a community where personal items are used efficiently, accessible to everyone, and trusted by all.
    </p>
  </div>

  <div className={styles.pillar}>
    <div className={styles.pillarIcon}>
      <img src="p2.png" alt="Our Value" className={styles.pillarImg} />
    </div>
    <h3 className={styles.pillarTitle}>Our Value</h3>
    <p className={styles.pillarText}>
      Helping people save money and make the most of their belongings by enabling secure, convenient, and flexible rentals.
    </p>
  </div>

  <div className={styles.pillar}>
    <div className={styles.pillarIcon}>
      <img src="p3.png" alt="Our Partnership" className={styles.pillarImg} />
    </div>
    <h3 className={styles.pillarTitle}>Our Partnership</h3>
    <p className={styles.pillarText}>
      Building stronger connections between owners and renters, fostering trust, shared benefits, and long-term engagement.
    </p>
  </div>
</div>
      </section>

{/* Why Rent It Section */}
<section className={styles.whyRent}>
  <div className={styles.whyHeader}>
    <span className={styles.badge}>Let's take a look</span>
    <h2>Why Rent It?</h2>
    <p>Discover the smart way to rent what you need and earn from the items you own</p>
  </div>

  <div className={styles.featuresGrid}>
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        <img src="p4.png" alt="Smart Sharing" />
      </div>
      <h3>Smart Sharing</h3>
      <p>
        Unlock the full potential of your belongings by renting them out to others, turning underused items into
        new opportunities and income.
      </p>
    </div>
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        <img src="p5.png" alt="Easy Access" />
      </div>
      <h3>Easy Access</h3>
      <p>
        Find the tools, equipment, and gear you need exactly when you need them, without the cost and commitment
        of buying.
      </p>
    </div>
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        <img src="p6.png" alt="Trusted Community" />
      </div>
      <h3>Trusted Community</h3>
      <p>
        Connect with reliable users in a secure platform where trust, transparency, and fair use are at the core
        of every transaction.
      </p>
    </div>
  </div>
</section>

      {/* Recently Active Items */}
      <section className={styles.recentItems}>
        <h2>Recently active items</h2>
        <div className={styles.itemsCarousel}>
          <div className={styles.itemCard}>
            <div className={styles.itemImage} style={{ backgroundImage: 'url("/classic-bicycle.png")' }}>
              <span className={styles.popularBadge}>POPULAR</span>
            </div>
            <h4>Used Bicycle</h4>
            <p className={styles.price}>D.a 500 - 700/day</p>
            <p className={styles.owner}>by Karim B</p>
          </div>
          <div className={styles.itemCard}>
            <div className={styles.itemImage} style={{ backgroundImage: 'url("/wooden-dining-table.png")' }}>
              <span className={styles.popularBadge}>POPULAR</span>
            </div>
            <h4>Table</h4>
            <p className={styles.price}>D.a 300 - 500/day</p>
            <p className={styles.owner}>by Mahrez.R</p>
          </div>
          <div className={styles.itemCard}>
            <div className={styles.itemImage} style={{ backgroundImage: 'url("/modern-laptop-workspace.png")' }}>
              <span className={styles.popularBadge}>POPULAR</span>
            </div>
            <h4>Used HP Laptop</h4>
            <p className={styles.price}>D.a 1000 - 1200/day</p>
            <p className={styles.owner}>by Slimani.J</p>
          </div>
          <div className={styles.itemCard}>
            <div className={styles.itemImage} style={{ backgroundImage: 'url("/studio-equipment.jpg")' }}>
              <span className={styles.popularBadge}>POPULAR</span>
            </div>
            <h4>Studio Equipment</h4>
            <p className={styles.price}>D.a 5000 - 7000/day</p>
            <p className={styles.owner}>by DJ.SNAKE</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonials}>
        <h2>Voices from Our Lovers</h2>
        <p className={styles.testimonialsSubtitle}>
          Discover what owners, renters, and community members are saying about their experience with DZ-RentIt and how
          it has made sharing and renting easier, safer, and more rewarding.
        </p>

        <div className={styles.testimonialsGrid}>
          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★ ★ ★ ★ ★</div>
            <p className={styles.testimonialText}>
              DZ-RentIt has completely changed how I use my belongings. I rented out my old bike and camera and earned
              extra income, all while helping others get what they need. Truly a game-changer!
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorAvatar}>EM</div>
              <div>
                <p className={styles.authorName}>Elon Musk</p>
                <p className={styles.authorRole}>RentIt - Communication Manager</p>
              </div>
            </div>
          </div>

          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★ ★ ★ ★</div>
            <p className={styles.testimonialText}>
              I love how easy and safe it is to rent items through DZ-RentIt. The platform is intuitive, and I always
              feel confident that my things are in good hands.
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorAvatar}>MR</div>
              <div>
                <p className={styles.authorName}>Mokhtar Rezzouq</p>
                <p className={styles.authorRole}>Dz- RentIt User</p>
              </div>
            </div>
          </div>

          <div className={styles.testimonialCard}>
            <div className={styles.stars}>★ ★ ★ ★ ★</div>
            <p className={styles.testimonialText}>
              Thanks to DZ-RentIt, I can try equipment I wouldn't normally buy, like camping gear or power tools. It
              saves me money and space while connecting me with a trustworthy community.
            </p>
            <div className={styles.testimonialAuthor}>
              <div className={styles.authorAvatar}>AD</div>
              <div>
                <p className={styles.authorName}>AbdelKarim Dahmani</p>
                <p className={styles.authorRole}>Dz- RentIt User</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <h2>Ready to Share and Earn with DZ-RentIt?</h2>
        <p>
          Join forward-thinking owners and renters who rely on our platform to make the most of their belongings,
          discover what they need without buying, and create a safer, more efficient way to rent. Start your sharing
          journey today.
        </p>
        <div className={styles.ctaButtons}>
          <Link to="/signup" className={styles.ctaBtnPrimary}>
            Get Started
          </Link>
          <Link to="/contact" className={styles.ctaBtnSecondary}>
            Contact Us
          </Link>
        </div>
      </section>

      {/* Contact Form */}
      <section className={styles.contactSection}>
        <div className={styles.contactContainer}>
          <h2>Send Us a Message</h2>
          <p>
            Have a question, suggestion, or partnership idea? Fill out the form and our team will get back to you within
            24 hours to help you share, rent, or collaborate with DZ-RentIt.
          </p>

          <form className={styles.contactForm}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Full Name</label>
                <input type="text" placeholder="Enter your Full Name" />
              </div>
              <div className={styles.formGroup}>
                <label>Email Address</label>
                <input type="email" placeholder="Enter your Email Address" />
              </div>
              <div className={styles.formGroup}>
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your Phone Number" />
              </div>
              <div className={styles.formGroup}>
                <label>User Type</label>
                <select>
                  <option>Enter your Full Name</option>
                  <option>Owner</option>
                  <option>Renter</option>
                  <option>Both</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Subject</label>
              <input type="text" placeholder="Brief subject of your inquiry" />
            </div>

            <div className={styles.formGroup}>
              <label>Message</label>
              <textarea placeholder="Please describe your inquiry in detail..." rows="6"></textarea>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Offices Section */}
      <section className={styles.offices}>
        <h2>Our Global Offices</h2>
        <p>Visit us at any of our locations</p>

        <div className={styles.officesGrid}>
          <div className={styles.officeCard}>
            <div className={styles.officeIcon}>📍</div>
            <h3>Constantine - Algeria</h3>
            <p>Business Center, El Madania District, Constantine, Algeria</p>
          </div>
          <div className={styles.officeCard}>
            <div className={styles.officeIcon}>📍</div>
            <h3>Algiers, Algeria</h3>
            <p>Bab Ezzouar Business District, Algiers, Algeria</p>
          </div>
          <div className={styles.officeCard}>
            <div className={styles.officeIcon}>📍</div>
            <h3>Oran, Algeria</h3>
            <p>Cansatiel Business District, Oran, Algeria</p>
          </div>
        </div>
      </section>
    </div>
  )
}
