"use client"

import { useState } from "react"
import { Bell, MessageSquare, Star, AlertCircle, CheckCircle } from "lucide-react"
import styles from "../../styles/dashboard-notifications.module.css"
import { notifications as initialNotifications, type Notification } from "../../data/mockDashboardData"

export default function DashboardNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
    console.log("[v0] Marked all notifications as read")
  }

  const handleNotificationClick = (id: number) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
    console.log("[v0] Marked notification as read:", id)
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "rental":
        return Bell
      case "message":
        return MessageSquare
      case "review":
        return Star
      case "system":
        return CheckCircle
      default:
        return AlertCircle
    }
  }

  return (
    <div className={styles.notifications}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>
            You have {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        <button className={styles.markAllButton} onClick={handleMarkAllRead}>
          Mark all as read
        </button>
      </div>

      <div className={styles.notificationsList}>
        {notifications.map((notification) => {
          const Icon = getIcon(notification.type)
          return (
            <div
              key={notification.id}
              className={`${styles.notificationCard} ${!notification.read ? styles.unread : ""}`}
              onClick={() => handleNotificationClick(notification.id)}
            >
              <div className={`${styles.iconWrapper} ${styles[`icon-${notification.type}`]}`}>
                <Icon size={20} />
              </div>

              <div className={styles.content}>
                <h3 className={styles.notificationTitle}>{notification.message}</h3>
                <span className={styles.notificationDate}>{notification.time}</span>
              </div>

              {!notification.read && <div className={styles.unreadDot} />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
