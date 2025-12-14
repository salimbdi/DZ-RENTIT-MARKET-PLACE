"use client"

import { useState } from "react"
import { Check, X, Clock, Calendar } from "lucide-react"
import styles from "../../styles/dashboard-my-rentals.module.css"
import { rentalRequests as initialRequests, type RentalRequest } from "../../data/mockDashboardData"

export default function DashboardMyRentals() {
  const [requests, setRequests] = useState<RentalRequest[]>(initialRequests)

  const handleAccept = (id: number) => {
    setRequests(requests.map((request) => (request.id === id ? { ...request, status: "accepted" as const } : request)))
    console.log("[v0] Accepted rental:", id)
  }

  const handleDecline = (id: number) => {
    setRequests(requests.map((request) => (request.id === id ? { ...request, status: "declined" as const } : request)))
    console.log("[v0] Declined rental:", id)
  }

  return (
    <div className={styles.myRentals}>
      <div className={styles.header}>
        <h1 className={styles.title}>My Rentals</h1>
        <p className={styles.subtitle}>Manage your rental requests and bookings</p>
      </div>

      <div className={styles.rentalsList}>
        {requests.map((request) => (
          <div key={request.id} className={styles.rentalCard}>
            <div className={styles.itemInfo}>
              <img
                src={request.item.image || "/placeholder.svg"}
                alt={request.item.title}
                className={styles.itemImage}
              />
              <div className={styles.itemDetails}>
                <h3 className={styles.itemTitle}>{request.item.title}</h3>
                <div className={styles.renterInfo}>
                  <div className={styles.avatar}>{request.renter.avatar}</div>
                  <div>
                    <p className={styles.renterName}>{request.renter.name}</p>
                    <p className={styles.renterRating}>⭐ {request.renter.rating}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.rentalDetails}>
              <div className={styles.detailItem}>
                <Calendar size={16} className={styles.detailIcon} />
                <div>
                  <p className={styles.detailLabel}>Rental Period</p>
                  <p className={styles.detailValue}>
                    {request.startDate} → {request.endDate}
                  </p>
                </div>
              </div>

              <div className={styles.detailItem}>
                <Clock size={16} className={styles.detailIcon} />
                <div>
                  <p className={styles.detailLabel}>Requested</p>
                  <p className={styles.detailValue}>{request.requestDate}</p>
                </div>
              </div>

              <div className={styles.priceSection}>
                <p className={styles.priceLabel}>Total Price</p>
                <p className={styles.priceValue}>{request.totalPrice.toLocaleString()} DZ</p>
              </div>
            </div>

            <div className={styles.statusSection}>
              <div className={`${styles.statusBadge} ${styles[`status-${request.status}`]}`}>
                {request.status === "pending" && <Clock size={14} />}
                {request.status === "accepted" && <Check size={14} />}
                {request.status === "declined" && <X size={14} />}
                <span>{request.status}</span>
              </div>

              {request.status === "pending" && (
                <div className={styles.actions}>
                  <button className={styles.acceptButton} onClick={() => handleAccept(request.id)}>
                    <Check size={16} />
                    Accept
                  </button>
                  <button className={styles.declineButton} onClick={() => handleDecline(request.id)}>
                    <X size={16} />
                    Decline
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
