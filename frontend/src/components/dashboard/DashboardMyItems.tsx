"use client"

import { useState } from "react"
import { Package, Edit, Trash2, Eye } from "lucide-react"
import styles from "../../styles/dashboard-my-items.module.css"
import { myItems as initialItems, type DashboardItem } from "../../data/mockDashboardData"

interface DashboardMyItemsProps {
  onAddItem: () => void
  onEditItem: (itemId: number) => void
}

export default function DashboardMyItems({ onAddItem, onEditItem }: DashboardMyItemsProps) {
  const [items, setItems] = useState<DashboardItem[]>(initialItems)
  const [selectedItem, setSelectedItem] = useState<DashboardItem | null>(null)

  const handleView = (item: DashboardItem) => {
    setSelectedItem(item)
    console.log("[v0] Viewing item:", item)
  }

  const handleEdit = (itemId: number) => {
    console.log("[v0] Editing item:", itemId)
    onEditItem(itemId)
  }

  const handleDelete = (itemId: number) => {
    if (confirm("Are you sure you want to delete this item?")) {
      setItems(items.filter((item) => item.id !== itemId))
      console.log("[v0] Deleted item:", itemId)
    }
  }

  return (
    <div className={styles.myItems}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>My Items</h1>
          <p className={styles.subtitle}>Manage your rental listings</p>
        </div>
        <button className={styles.addButton} onClick={onAddItem}>
          <Package size={20} />
          Add New Item
        </button>
      </div>

      <div className={styles.itemsGrid}>
        {items.map((item) => (
          <div key={item.id} className={styles.itemCard}>
            <div className={styles.imageContainer}>
              <img src={item.image || "/placeholder.svg"} alt={item.title} className={styles.itemImage} />
              <div className={`${styles.statusBadge} ${styles[`status-${item.status}`]}`}>{item.status}</div>
            </div>

            <div className={styles.itemContent}>
              <div className={styles.itemHeader}>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <span className={styles.category}>{item.category}</span>
              </div>

              <div className={styles.itemStats}>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Price</span>
                  <span className={styles.statValue}>{item.price} DZ/day</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Rentals</span>
                  <span className={styles.statValue}>{item.rentals}</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Rating</span>
                  <span className={styles.statValue}>⭐ {item.rating}</span>
                </div>
              </div>

              <div className={styles.itemActions}>
                <button className={styles.actionButton} onClick={() => handleView(item)}>
                  <Eye size={16} />
                  View
                </button>
                <button className={styles.actionButton} onClick={() => handleEdit(item.id)}>
                  <Edit size={16} />
                  Edit
                </button>
                <button
                  className={`${styles.actionButton} ${styles.deleteButton}`}
                  onClick={() => handleDelete(item.id)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className={styles.modal} onClick={() => setSelectedItem(null)}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeButton} onClick={() => setSelectedItem(null)}>
              ×
            </button>
            <img
              src={selectedItem.image || "/placeholder.svg"}
              alt={selectedItem.title}
              className={styles.modalImage}
            />
            <h2 className={styles.modalTitle}>{selectedItem.title}</h2>
            <div className={styles.modalDetails}>
              <p>
                <strong>Category:</strong> {selectedItem.category}
              </p>
              <p>
                <strong>Price:</strong> {selectedItem.price} DZ/day
              </p>
              <p>
                <strong>Status:</strong> {selectedItem.status}
              </p>
              <p>
                <strong>Total Rentals:</strong> {selectedItem.rentals}
              </p>
              <p>
                <strong>Rating:</strong> ⭐ {selectedItem.rating}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
