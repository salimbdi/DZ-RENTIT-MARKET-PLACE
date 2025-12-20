"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Heart,
  MapPin,
  Star,
  Shield,
  Clock,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Repeat,
  Plus,
  Minus,
} from "lucide-react"
import type { Item, PageName } from "../types"
import { allItems } from "../data/items"
import Header from "../Components/Header"
import Footer from "../Components/Footer"
import styles from "../styles/item-details.module.css"

interface ItemDetailsPageProps {
  item: Item
  onNavigate: (page: PageName) => void
  onBack: () => void
  onSelectItem: (item: Item) => void
}

// Mock reviews data
const mockReviews = [
  {
    id: 1,
    user: "Jordan K",
    avatar: "/user-jordan.jpg",
    rating: 5,
    badge: "Professional",
    timeAgo: "2 months ago",
    borrowed: true,
  },
  {
    id: 2,
    user: "Reuvie B",
    avatar: "/user-reuvie.jpg",
    rating: 5,
    badge: null,
    badgeIcons: ["VS", "S/S"],
    timeAgo: "3 months ago",
    borrowed: true,
  },
  {
    id: 3,
    user: "Reuvie B",
    avatar: "/user-reuvie.jpg",
    rating: 5,
    badge: "50",
    timeAgo: "3 months ago",
    borrowed: true,
  },
]

export default function ItemDetailsPage({ item, onNavigate, onBack, onSelectItem }: ItemDetailsPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState(new Date(2025, 11)) // December 2025
  const [pickupDate, setPickupDate] = useState<number | null>(null)
  const [dropoffDate, setDropoffDate] = useState<number | null>(null)

  // Generate multiple images for gallery
  const images = [
    item.image || `/placeholder.svg?height=500&width=700&query=${encodeURIComponent(item.title)}`,
    `/placeholder.svg?height=500&width=700&query=${encodeURIComponent(item.title)} detail view`,
  ]

  // Get more items from same owner or similar category
  const moreItems = allItems
    .filter((i) => i.id !== item.id && (i.owner?.name === item.owner?.name || i.category === item.category))
    .slice(0, 3)

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    return { firstDay, daysInMonth }
  }

  const { firstDay, daysInMonth } = getDaysInMonth(selectedMonth)
  const monthName = selectedMonth.toLocaleString("default", { month: "long", year: "numeric" })

  const handlePrevMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))
  }

  const handleDateClick = (day: number) => {
    if (!pickupDate || (pickupDate && dropoffDate)) {
      setPickupDate(day)
      setDropoffDate(null)
    } else if (day > pickupDate) {
      setDropoffDate(day)
    } else {
      setPickupDate(day)
      setDropoffDate(null)
    }
  }

  const isDateInRange = (day: number) => {
    if (!pickupDate || !dropoffDate) return false
    return day > pickupDate && day < dropoffDate
  }

  const handleSendRequest = () => {
    alert(`Booking request sent for ${item.title}!`)
  }

  const handleContact = () => {
    alert(`Opening chat with ${item.owner?.name}...`)
  }

  // Key features based on category
  const keyFeatures = [
    `High quality ${item.category} equipment`,
    "Well maintained and regularly serviced",
    "Includes all necessary accessories",
    "Available for pickup or delivery",
    "Flexible rental periods",
    "Insurance coverage available",
  ]

  const whatsIncluded = [item.title, "Carrying case/bag", "Charger/power adapter", "User manual"]

  return (
    <div className={styles.page}>
      <Header onNavigate={(page) => onNavigate(page as PageName)} variant="solid" />

      <main className={styles.main}>
        {/* Back Button */}
        <button className={styles.backBtn} onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
          <span>Back to listings</span>
        </button>

        {/* Image Gallery Section */}
        <section className={styles.imageGallery}>
          <div className={styles.mainImageContainer}>
            <img src={images[currentImageIndex] || "/placeholder.svg"} alt={item.title} className={styles.mainImage} />
            {images.length > 1 && (
              <>
                <button
                  className={`${styles.galleryNav} ${styles.galleryNavPrev}`}
                  onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  className={`${styles.galleryNav} ${styles.galleryNavNext}`}
                  onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className={styles.thumbnails}>
              {images.map((img, idx) => (
                <button
                  key={idx}
                  className={`${styles.thumbnail} ${idx === currentImageIndex ? styles.thumbnailActive : ""}`}
                  onClick={() => setCurrentImageIndex(idx)}
                >
                  <img src={img || "/placeholder.svg"} alt={`${item.title} ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Title */}
        <h1 className={styles.title}>{item.title}</h1>

        {/* Owner and Map Section */}
        <section className={styles.ownerMapSection}>
          <div className={styles.ownerDetails}>
            <div className={styles.ownerHeader}>
              <img
                src={item.owner?.avatar || "/placeholder.svg?height=50&width=50&query=user avatar"}
                alt={item.owner?.name}
                className={styles.ownerAvatar}
              />
              <div>
                <p className={styles.ownedBy}>
                  Owned by <strong>{item.owner?.name}</strong>
                </p>
              </div>
            </div>

            <div className={styles.ownerStats}>
              <div className={styles.ownerStat}>
                <CheckCircle className="w-4 h-4" />
                <span>Identified</span>
              </div>
              <div className={styles.ownerStat}>
                <Clock className="w-4 h-4" />
                <span>Usually responds within an hour</span>
              </div>
              <div className={styles.ownerStat}>
                <Star className="w-4 h-4" />
                <span>85% response rate</span>
              </div>
              <div className={styles.ownerStat}>
                <MapPin className="w-4 h-4" />
                <span>{item.location}</span>
              </div>
              <div className={styles.ownerStat}>
                <Shield className="w-4 h-4" />
                <span>
                  Equipment is insured with no excess in the event of damage.{" "}
                  <a href="#" className={styles.readMore}>
                    Read more
                  </a>
                </span>
              </div>
            </div>

            <button className={styles.sendMessageBtn} onClick={handleContact}>
              Send message
            </button>
          </div>

          <div className={styles.mapContainer}>
            <img src="/map-location-algeria.jpg" alt="Location map" className={styles.mapImage} />
            <div className={styles.mapControls}>
              <button className={styles.mapControlBtn}>
                <Plus className="w-4 h-4" />
              </button>
              <button className={styles.mapControlBtn}>
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className={styles.descriptionSection}>
          <p className={styles.shortDescription}>{item.description}</p>

          <div className={styles.descriptionBlock}>
            <h3>
              <span className={styles.descIcon}>📝</span> Description
            </h3>
            <p>
              Professional {item.category} equipment with a constant aperture - perfect for landscape, interiors,
              architecture, travel vlogs, events, and cinematic video. Compact, lightweight, and gimbal-friendly with
              internal zoom design for stable balance.
            </p>
          </div>

          <div className={styles.descriptionBlock}>
            <h3>Key Features</h3>
            <ul className={styles.featureList}>
              {keyFeatures.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className={styles.descriptionBlock}>
            <h3>
              <span className={styles.descIcon}>📦</span> What's Included
            </h3>
            <ul className={styles.includedList}>
              {whatsIncluded.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={styles.cancellationTerms}>
            <h4>CANCELLATION TERMS</h4>
            <p>
              Free cancellation until 2 days before your rental starts. After that, you'll get half your money back
              until the day before.{" "}
              <a href="#" className={styles.readMore}>
                Read more
              </a>
            </p>
          </div>
        </section>

        {/* Reviews Section */}
        <section className={styles.reviewsSection}>
          <h2>Reviews</h2>

          <div className={styles.reviewsList}>
            {mockReviews.map((review) => (
              <div key={review.id} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <img src={review.avatar || "/placeholder.svg"} alt={review.user} className={styles.reviewAvatar} />
                  <div className={styles.reviewInfo}>
                    <p className={styles.reviewUser}>
                      {review.user} borrowed <strong>{item.title}</strong>
                    </p>
                    {review.badge && <span className={styles.reviewBadge}>{review.badge}</span>}
                    {review.badgeIcons && (
                      <div className={styles.badgeIcons}>
                        {review.badgeIcons.map((icon, idx) => (
                          <span key={idx} className={styles.badgeIcon}>
                            {icon}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className={styles.reviewMeta}>
                  <span className={styles.reviewTime}>{review.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>

          <button className={styles.showMoreBtn}>Show more</button>

          <div className={styles.otherReviews}>
            <h3>Reviews for other items belonging to {item.owner?.name}</h3>
            <div className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <img src="/abstract-geometric-shapes.png" alt="User" className={styles.reviewAvatar} />
                <div className={styles.reviewInfo}>
                  <p className={styles.reviewUser}>
                    Tinaphe N borrowed <strong>Sony 18-105mm F4</strong>
                  </p>
                  <div className={styles.reviewStars}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4" fill="#f5a623" color="#f5a623" />
                    ))}
                    <span>5/5</span>
                  </div>
                </div>
              </div>
              <span className={styles.reviewTime}>1 year ago</span>
            </div>
          </div>
        </section>

        {/* Calendar Section */}
        <section className={styles.calendarSection}>
          <div className={styles.calendarContainer}>
            <div className={styles.calendarHeader}>
              <button onClick={handlePrevMonth} className={styles.calendarNavBtn}>
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3>{monthName}</h3>
              <button onClick={handleNextMonth} className={styles.calendarNavBtn}>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className={styles.calendarGrid}>
              <div className={styles.calendarWeekdays}>
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <span key={day}>{day}</span>
                ))}
              </div>
              <div className={styles.calendarDays}>
                {[...Array(firstDay)].map((_, i) => (
                  <span key={`empty-${i}`} className={styles.calendarDayEmpty}></span>
                ))}
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1
                  const isPickup = pickupDate === day
                  const isDropoff = dropoffDate === day
                  const inRange = isDateInRange(day)
                  return (
                    <button
                      key={day}
                      className={`${styles.calendarDay} ${isPickup ? styles.calendarDayPickup : ""} ${isDropoff ? styles.calendarDayDropoff : ""} ${inRange ? styles.calendarDayInRange : ""}`}
                      onClick={() => handleDateClick(day)}
                    >
                      {day}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className={styles.dateSelection}>
              <div className={styles.dateBox}>
                <span className={styles.dateLabel}>Pickup</span>
                <span className={styles.dateValue}>
                  {pickupDate
                    ? `${selectedMonth.getMonth() + 1}/${pickupDate}/${selectedMonth.getFullYear()}`
                    : "Select date"}
                </span>
              </div>
              <div className={styles.dateBox}>
                <span className={styles.dateLabel}>Drop off</span>
                <span className={styles.dateValue}>
                  {dropoffDate
                    ? `${selectedMonth.getMonth() + 1}/${dropoffDate}/${selectedMonth.getFullYear()}`
                    : "Select date"}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.rentalPeriodSection}>
            <h2>Select rental period</h2>
            <button className={styles.sendRequestBtn} onClick={handleSendRequest}>
              Send a request
            </button>
            <p className={styles.noStrings}>
              <Repeat className="w-4 h-4" />
              No strings attached when you send a request.
              <br />
              Ask any questions to {item.owner?.name}
            </p>

            <div className={styles.priceTiers}>
              <p className={styles.priceNote}>
                PRICES FOR ALL PERIODS
                <br />
                <small>Select days in the calendar to see the exact price.</small>
              </p>
              <div className={styles.priceBoxes}>
                <div className={styles.priceBox}>
                  <span className={styles.priceAmount}>DZD {item.price * 1}</span>
                  <span className={styles.pricePeriod}>1 day</span>
                </div>
                <div className={styles.priceBox}>
                  <span className={styles.priceAmount}>DZD {item.price * 3}</span>
                  <span className={styles.pricePeriod}>3 days</span>
                </div>
                <div className={styles.priceBox}>
                  <span className={styles.priceAmount}>DZD {item.price * 7}</span>
                  <span className={styles.pricePeriod}>1 week</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* More Items Section */}
        <section className={styles.moreItemsSection}>
          <h2>More items from {item.owner?.name}</h2>
          <div className={styles.moreItemsGrid}>
            {moreItems.map((relatedItem) => (
              <div key={relatedItem.id} className={styles.moreItemCard} onClick={() => onSelectItem(relatedItem)}>
                <div className={styles.moreItemImage}>
                  <img src={relatedItem.image || "/placeholder.svg"} alt={relatedItem.title} />
                  <button
                    className={styles.moreItemFavorite}
                    onClick={(e) => {
                      e.stopPropagation()
                    }}
                  >
                    <Heart className="w-4 h-4" />
                  </button>
                </div>
                <div className={styles.moreItemInfo}>
                  <h4>{relatedItem.title}</h4>
                  <div className={styles.moreItemMeta}>
                    <div className={styles.moreItemRating}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3"
                          fill={i < relatedItem.rating ? "#f5a623" : "none"}
                          color={i < relatedItem.rating ? "#f5a623" : "#ccc"}
                        />
                      ))}
                    </div>
                    <span className={styles.moreItemPrice}>DZD {relatedItem.price}/day</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer onNavigate={(page) => onNavigate(page as PageName)} />
    </div>
  )
}
