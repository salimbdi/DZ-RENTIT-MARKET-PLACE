"use client"

import styles from "../styles/reviews.module.css"

interface Review {
  id: number
  text: string
  rating: number
  item: string
  time: string
}

export default function Reviews() {
  const reviews: Review[] = [
    {
      id: 1,
      text: "Easy and everything went smoothly - James was great to deal with and responded s ...",
      rating: 5,
      item: "Morten D rented Roof Box Exodus 360L Black car Luggage ...",
      time: "an hour ago",
    },
    {
      id: 2,
      text: "Thank you so much for every thing you are the best",
      rating: 5,
      item: "Faezeh B rented Sony 50mm F1.4 GM Prime Lens (Sony 50...",
      time: "an hour ago",
    },
    {
      id: 3,
      text: "So helpful and quick to reply! ❤",
      rating: 5,
      item: "Hannah G rented Slim portable treadmill 1-12km/h studio film p...",
      time: "an hour ago",
    },
    {
      id: 4,
      text: "Excellent b",
      rating: 5,
      item: "Sarah L rented",
      time: "2 hours ago",
    },
  ]

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Some love from our users</h2>

        <div className={styles.grid}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.card}>
              <div className={styles.timeRating}>
                <span className={styles.time}>{review.time}</span>
                <div className={styles.rating}>
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className={styles.heart}>
                      ❤
                    </span>
                  ))}
                </div>
              </div>
              <p className={styles.text}>{review.text}</p>
              <p className={styles.itemName}>{review.item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
