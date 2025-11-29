"use client";

import { useState, useEffect, useRef } from "react";
import styles from "./LeftGallery.module.css";

export default function LeftGallery({
  images = ["/image1.png", "/image2.png", "/image3.png"],
  interval = 3000,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    // start interval
    intervalRef.current = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % images.length);
    }, interval);

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [images.length, interval]);

  // stop auto-play while user is interacting (optional UX nicety)
  const pause = () => clearInterval(intervalRef.current);
  const resume = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % images.length);
    }, interval);
  };

  return (
    <div className={styles.leftSide}>
      <div
        className={styles.carousel}
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {/* Render all images stacked (absolute) to avoid layout shifts */}
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Slide ${idx + 1}`}
            className={`${styles.carouselImage} ${
              currentIndex === idx ? styles.show : ""
            }`}
            loading="lazy"
            draggable={false}
            onError={(e) => {
              // graceful fallback: dim broken image
              e.currentTarget.style.opacity = 0.25;
            }}
          />
        ))}

        <div className={styles.dots} role="tablist" aria-label="Gallery dots">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"                 /* مهم: يمنع submit أو سلوك غير متوقع */
              className={`${styles.dot} ${
                currentIndex === idx ? styles.activeDot : ""
              }`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
