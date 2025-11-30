"use client"

import { useState, useRef } from "react"
import styles from "./RecentItemsCarousel.module.css"

export default function RecentItemsCarousel() {
  const scrollContainerRef = useRef(null)
  const [scrollPosition, setScrollPosition] = useState(0)
  const [maxScroll, setMaxScroll] = useState(0)

  const items = [
    {
      id: 1,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 2,
      title: "Table",
      price: "D.a 300 - 500/day",
      owner: "by Mahrez.R",
      image: "/wooden-dining-table.png",
    },
    {
      id: 3,
      title: "Used HP Laptop",
      price: "D.a 1000 - 1200/day",
      owner: "by Slimani.J",
      image: "/modern-laptop-workspace.png",
    },
    {
      id: 4,
      title: "Studio Equipment",
      price: "D.a 5000 - 7000/day",
      owner: "by DJ.SNAKE",
      image: "/studio-equipment.jpg",
    },
    {
      id: 5,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 6,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 7,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 8,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 9,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },
    {
      id: 10,
      title: "Used Bicycle",
      price: "D.a 500 - 700/day",
      owner: "by Karim B",
      image: "/classic-bicycle.png",
    },



  ]

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      setScrollPosition(container.scrollLeft)
      setMaxScroll(container.scrollWidth - container.clientWidth)
    }
  }

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      setTimeout(handleScroll, 300)
    }
  }

  const scrollProgress = maxScroll > 0 ? (scrollPosition / maxScroll) * 100 : 0

  return (
    <section className={styles.recentItems}>
      <h2>Recently active items</h2>
      <div className={styles.carouselContainer}>
        <button className={styles.arrowBtn + " " + styles.leftArrow} onClick={() => scroll("left")}>
          ◀
        </button>

        <div className={styles.itemsCarousel} ref={scrollContainerRef} onScroll={handleScroll}>
          {items.map((item) => (
            <div key={item.id} className={styles.itemCard}>
              <div className={styles.itemImage} style={{ backgroundImage: `url("${item.image}")` }}>
                <span className={styles.popularBadge}>POPULAR</span>
              </div>
              <h4>{item.title}</h4>
              <p className={styles.price}>{item.price}</p>
              <p className={styles.owner}>{item.owner}</p>
            </div>
          ))}
        </div>

        <button className={styles.arrowBtn + " " + styles.rightArrow} onClick={() => scroll("right")}>
          ▶
        </button>
      </div>

      <div className={styles.sliderContainer}>
        <div className={styles.sliderBar}>
          <div className={styles.sliderProgress} style={{ width: `${scrollProgress}%` }}></div>
        </div>
      </div>
    </section>
  )
}
