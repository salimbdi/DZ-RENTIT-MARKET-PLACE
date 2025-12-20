"use client"

import { TrendingUp, Package, ShoppingBag, MessageSquare, DollarSign, Bell } from "lucide-react"
import styles from "../../styles/dashboard-overview.module.css"

const statsCards = [
  {
    id: 1,
    title: "Total Items",
    value: "12",
    change: "+2 this month",
    icon: Package,
    color: "#a303a0",
  },
  {
    id: 2,
    title: "Total Rentals",
    value: "48",
    change: "+8 this month",
    icon: ShoppingBag,
    color: "#f5a623",
  },
  {
    id: 3,
    title: "Messages",
    value: "23",
    change: "5 unread",
    icon: MessageSquare,
    color: "#803182",
  },
  {
    id: 4,
    title: "Revenue",
    value: "245,000 DZ",
    change: "+12% this month",
    icon: DollarSign,
    color: "#5a2360",
  },
]

const recentRequests = [
  {
    id: 1,
    renter: "Sarah Johnson",
    item: "Canon EOS R5 Camera",
    date: "2024-01-15",
    status: "pending",
    price: "8,500 DZ",
  },
  {
    id: 2,
    renter: "Mike Chen",
    item: "DJI Mavic 3 Drone",
    date: "2024-01-14",
    status: "accepted",
    price: "12,000 DZ",
  },
  {
    id: 3,
    renter: "Emma Wilson",
    item: "Sony A7 III Camera",
    date: "2024-01-13",
    status: "pending",
    price: "7,500 DZ",
  },
  {
    id: 4,
    renter: "James Brown",
    item: "GoPro Hero 11",
    date: "2024-01-12",
    status: "accepted",
    price: "4,500 DZ",
  },
]

const notifications = [
  {
    id: 1,
    type: "rental",
    message: "New rental request for Canon EOS R5",
    time: "2 hours ago",
  },
  {
    id: 2,
    type: "message",
    message: "Mike Chen sent you a message",
    time: "5 hours ago",
  },
  {
    id: 3,
    type: "review",
    message: "Emma Wilson left you a 5-star review",
    time: "1 day ago",
  },
]

export default function DashboardOverview() {
  return (
    <div className={styles.overview}>
      <div className={styles.header}>
        <h1 className={styles.title}>Overview</h1>
        <p className={styles.subtitle}>Welcome back! Here's what's happening with your rentals.</p>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        {statsCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.id} className={styles.statCard}>
              <div className={styles.statHeader}>
                <div className={styles.statInfo}>
                  <p className={styles.statTitle}>{stat.title}</p>
                  <h3 className={styles.statValue}>{stat.value}</h3>
                </div>
                <div className={styles.statIcon} style={{ background: `${stat.color}15`, color: stat.color }}>
                  <Icon size={24} />
                </div>
              </div>
              <p className={styles.statChange}>
                <TrendingUp size={14} />
                {stat.change}
              </p>
            </div>
          )
        })}
      </div>

      <div className={styles.contentGrid}>
        {/* Recent Requests */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent Requests</h2>
            <button className={styles.viewAllButton}>View all</button>
          </div>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Renter</th>
                  <th>Item</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {recentRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.renter}</td>
                    <td>{request.item}</td>
                    <td>{request.date}</td>
                    <td>
                      <span className={`${styles.statusBadge} ${styles[`status-${request.status}`]}`}>
                        {request.status}
                      </span>
                    </td>
                    <td className={styles.price}>{request.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Notifications */}
        <div className={styles.notificationsSection}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent Notifications</h2>
            <button className={styles.viewAllButton}>View all</button>
          </div>
          <div className={styles.notificationsList}>
            {notifications.map((notification) => (
              <div key={notification.id} className={styles.notificationItem}>
                <div className={styles.notificationIcon}>
                  <Bell size={16} />
                </div>
                <div className={styles.notificationContent}>
                  <p className={styles.notificationMessage}>{notification.message}</p>
                  <span className={styles.notificationTime}>{notification.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
