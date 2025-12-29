"use client"
/*--------------------------------R--------------------------------              */
import { useState } from "react"
import {
  Search,
  User,
  Calendar,
  MapPin,
  Mail,
  Phone,
  Heart,
  Edit2,
  ShoppingBag,
  MessageCircle,
  Plus,
  X,
} from "lucide-react"
import styles from "../styles/profile.module.css"
import type { PageName } from "../types"

interface ProfilePageProps {
  onNavigate: (page: PageName) => void
  isOwner?: boolean
}

interface UserProfile {
  name: string
  gender: string
  birthDate: string
  address: string
  email: string
  phone: string
  bio: string
  rating: number
  coverPhoto: string
  avatar: string
}

interface UserItem {
  id: number
  title: string
  image: string
  priceRange: string
  rating: number
}

const initialUserProfile: UserProfile = {
  name: "Charles Deo",
  gender: "Male",
  birthDate: "June 26, 1980",
  address: "2239 Hog Camp Road, Schaumburg",
  email: "charles5182@ummoh.com",
  phone: "33757005467",
  bio: `Hi, I'm Charles Deo! I'm passionate about sharing and connecting with people through the items I own. I believe that the best way to make life easier and more sustainable is by lending what we have to others who need it, instead of letting things sit unused. Every item I share is cared for carefully, and I make sure each rental experience is safe, smooth, and enjoyable for everyone involved.

I enjoy seeing how my belongings can help others—whether it's for a project, an event, or just trying something new without committing to buying it. For me, renting isn't just about items; it's about building trust, fostering a sense of community, and creating opportunities for people to make the most of what they need. I'm always happy to answer questions, give tips, and make sure each transaction feels personal and hassle-free.

Let's make borrowing and lending simple, responsible, and fun. I'm excited to share my things with you and help you get exactly what you need when you need it!`,
  rating: 5,
  coverPhoto: "/stylish-man-in-sweater-cover-photo.jpg",
  avatar: "/placeholder-user.jpg",
}

const initialUserItems: UserItem[] = [
  {
    id: 1,
    title: "K2 karcher pressure washer",
    image: "/yellow-karcher-pressure-washer.jpg",
    priceRange: "DZD 80- 220/ day",
    rating: 5,
  },
  {
    id: 2,
    title: "Sigma 16-28mm 2.8 - sony e mount - full frame lens",
    image: "/camera-lenses-sigma-sony.jpg",
    priceRange: "DZD 160 - 250/ day",
    rating: 5,
  },
  {
    id: 3,
    title: "Bosch corded drill with bits and extra hand tools",
    image: "/bosch-drill-power-tools.jpg",
    priceRange: "DZD 150 - 200/ day",
    rating: 5,
  },
]

const suggestedUsers = [
  { id: 1, name: "Eddie Lobanovskiy", email: "lobanovskiy@gmail.com", avatar: "/placeholder-user.jpg" },
  { id: 2, name: "Alexey Stave", email: "alexeyst@gmail.com", avatar: "/placeholder-user.jpg" },
  { id: 3, name: "Anton Tkacheve", email: "tkacheveanton@gmail.com", avatar: "/placeholder-user.jpg" },
]

const activeUsers = [
  { id: 1, name: "Shelby Goode", status: "Online", time: "2 min ago", avatar: "/placeholder-user.jpg" },
  { id: 2, name: "Robert Bacins", status: "Busy", time: "8 min ago", avatar: "/placeholder-user.jpg" },
  { id: 3, name: "John Carilo", status: "Online", time: "20 min ago", avatar: "/placeholder-user.jpg" },
  { id: 4, name: "Adriene Watson", status: "Online", time: "25 min ago", avatar: "/placeholder-user.jpg" },
]

export default function ProfilePage({ onNavigate, isOwner = true }: ProfilePageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [userRating, setUserRating] = useState(0)
  const [userProfile, setUserProfile] = useState<UserProfile>(initialUserProfile)
  const [userItems, setUserItems] = useState<UserItem[]>(initialUserItems)

  const [showEditProfileModal, setShowEditProfileModal] = useState(false)
  const [showEditBioModal, setShowEditBioModal] = useState(false)
  const [editProfileData, setEditProfileData] = useState({ ...userProfile })
  const [editBioText, setEditBioText] = useState(userProfile.bio)

  const handleLogout = () => {
    onNavigate("home")
  }

  const handleSaveProfile = () => {
    setUserProfile({ ...editProfileData })
    setShowEditProfileModal(false)
  }

  const handleSaveBio = () => {
    setUserProfile({ ...userProfile, bio: editBioText })
    setShowEditBioModal(false)
  }

  const handleRemoveItem = (itemId: number) => {
    setUserItems(userItems.filter((item) => item.id !== itemId))
  }

  const handleAddNewItem = () => {
    onNavigate("dashboard-add-item")
  }

  const handleEditCoverPhoto = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (event) => {
          setUserProfile({ ...userProfile, coverPhoto: event.target?.result as string })
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.logoSection} onClick={() => onNavigate("home")}>
            <img src="/logo o.svg" alt="Dz-RentIT" className={styles.logo} />
          </div>

          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} size={16} />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>

          <div className={styles.userSection}>
            <div className={styles.userInfo}>
              <span className={styles.userName}>{userProfile.name}</span>
              <span className={styles.logoutText} onClick={handleLogout}>
                Log out
              </span>
            </div>
            <div className={styles.headerAvatar}>
              <img src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Left Sidebar - About */}
        <aside className={styles.leftSidebar}>
          <div className={styles.aboutCard}>
            <div className={styles.aboutHeader}>
              <h3 className={styles.aboutTitle}>About</h3>
              {isOwner && (
                <button className={styles.editProfileBtn} onClick={() => setShowEditProfileModal(true)}>
                  Edit Profile
                </button>
              )}
            </div>

            <div className={styles.aboutInfo}>
              <div className={styles.infoItem}>
                <User size={16} className={styles.infoIcon} />
                <span>{userProfile.gender}</span>
              </div>
              <div className={styles.infoItem}>
                <Calendar size={16} className={styles.infoIcon} />
                <span>Born {userProfile.birthDate}</span>
              </div>
              <div className={styles.infoItem}>
                <MapPin size={16} className={styles.infoIcon} />
                <span>{userProfile.address}</span>
              </div>
              <div className={styles.infoItem}>
                <Mail size={16} className={styles.infoIcon} />
                <span>{userProfile.email}</span>
              </div>
              <div className={styles.infoItem}>
                <Phone size={16} className={styles.infoIcon} />
                <span>{userProfile.phone}</span>
              </div>
            </div>

            {isOwner ? (
              <div className={styles.actionButtons}>
                <button className={styles.actionBtn}>
                  <ShoppingBag size={14} />
                  Basket
                </button>
                <button className={styles.actionBtn}>
                  <MessageCircle size={14} />
                  Messages
                </button>
              </div>
            ) : (
              <button className={styles.sendMessageBtn}>Send message</button>
            )}
          </div>
        </aside>

        {/* Center Content */}
        <div className={styles.centerContent}>
          {/* Cover Photo */}
          <div className={styles.coverPhotoSection}>
            <img src={userProfile.coverPhoto || "/placeholder.svg"} alt="Cover" className={styles.coverPhoto} />
            {isOwner && (
              <button className={styles.editCoverBtn} onClick={handleEditCoverPhoto}>
                Edit Cover Photo
              </button>
            )}
            <div className={styles.profileInfo}>
              <div className={styles.profileAvatar}>
                <img src={userProfile.avatar || "/placeholder.svg"} alt={userProfile.name} />
              </div>
              <div className={styles.profileDetails}>
                <h1 className={styles.profileName}>{userProfile.name}</h1>
                <div className={styles.ratingStars}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Heart
                      key={star}
                      size={16}
                      fill={star <= userProfile.rating ? "#e74c3c" : "none"}
                      stroke={star <= userProfile.rating ? "#e74c3c" : "#ccc"}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className={styles.bioCard}>
            <div className={styles.bioHeader}>
              <h3 className={styles.bioTitle}>Bio</h3>
              {isOwner && (
                <button className={styles.editBioBtn} onClick={() => setShowEditBioModal(true)}>
                  <Edit2 size={12} />
                  Edit
                </button>
              )}
            </div>
            <p className={styles.bioText}>{userProfile.bio}</p>
          </div>

          {/* Rate section for visitors */}
          {!isOwner && (
            <div className={styles.rateSection}>
              <h3 className={styles.rateTitle}>Rate</h3>
              <div className={styles.rateStars}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Heart
                    key={star}
                    size={24}
                    fill={star <= userRating ? "#e74c3c" : "none"}
                    stroke={star <= userRating ? "#e74c3c" : "#e74c3c"}
                    onClick={() => setUserRating(star)}
                    style={{ cursor: "pointer" }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className={styles.rightSidebar}>
          {/* You might know */}
          <div className={styles.suggestCard}>
            <h3 className={styles.suggestTitle}>You might know</h3>
            <div className={styles.suggestList}>
              {suggestedUsers.map((user) => (
                <div key={user.id} className={styles.suggestItem}>
                  <img src={user.avatar || "/placeholder.svg"} alt={user.name} className={styles.suggestAvatar} />
                  <div className={styles.suggestInfo}>
                    <span className={styles.suggestName}>{user.name}</span>
                    <span className={styles.suggestEmail}>{user.email}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Users */}
          <div className={styles.activeCard}>
            <h3 className={styles.activeTitle}>Active</h3>
            <div className={styles.activeList}>
              {activeUsers.map((user) => (
                <div key={user.id} className={styles.activeItem}>
                  <div className={styles.activeAvatarWrapper}>
                    <img src={user.avatar || "/placeholder.svg"} alt={user.name} className={styles.activeAvatar} />
                    <span className={`${styles.statusDot} ${user.status === "Online" ? styles.online : styles.busy}`} />
                  </div>
                  <div className={styles.activeInfo}>
                    <span className={styles.activeName}>{user.name}</span>
                    <span className={styles.activeStatus}>{user.status}</span>
                  </div>
                  <span className={styles.activeTime}>{user.time}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Browse my Rentals - Only for owner */}
      {isOwner && (
        <section className={styles.rentalsSection}>
          <h2 className={styles.rentalsTitle}>Browse my Rentals</h2>
          <div className={styles.rentalsGrid}>
            {userItems.map((item) => (
              <div key={item.id} className={styles.itemCard}>
                <div className={styles.itemImageContainer}>
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className={styles.itemImage} />
                  <div className={styles.itemRating}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Heart
                        key={star}
                        size={12}
                        fill={star <= item.rating ? "#e74c3c" : "none"}
                        stroke={star <= item.rating ? "#e74c3c" : "#ccc"}
                      />
                    ))}
                  </div>
                  <div className={styles.itemOwnerAvatar}>
                    <img src={userProfile.avatar || "/placeholder.svg"} alt="" />
                  </div>
                </div>
                <div className={styles.itemInfo}>
                  <h4 className={styles.itemTitle}>{item.title}</h4>
                  <p className={styles.itemPrice}>{item.priceRange}</p>
                  <button className={styles.removeBtn} onClick={() => handleRemoveItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className={styles.addNewBtn} onClick={handleAddNewItem}>
            Add new Item
            <Plus size={16} />
          </button>
        </section>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo} onClick={() => onNavigate("home")}>
              <img src="/logo o.svg" alt="Dz-RentIT" className={styles.footerLogoSvg} />
            </div>
            <p className={styles.footerTagline}>
              Smart peer-to-peer item
              <br />
              sharing and renting for
              <br />
              owners
              <br />
              and renters accross Algeria
            </p>
            <div className={styles.footerContact}>
              <p>
                <MapPin size={14} /> Algiers, Algeria
              </p>
              <p>
                <Mail size={14} /> contact@rent-it.dz
              </p>
              <p>
                <Phone size={14} /> +213 (0) 21 xx xx xx
              </p>
            </div>
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.footerColumn}>
              <h4>Solutions</h4>
              <ul>
                <li>Rent Items</li>
                <li>Share Belongings</li>
                <li>Flexible Booking</li>
              </ul>
            </div>
            <div className={styles.footerColumn}>
              <h4>Platform</h4>
              <ul>
                <li>Dashboard</li>
                <li>Availability</li>
                <li>Item Management</li>
              </ul>
            </div>
            <div className={styles.footerColumn}>
              <h4>Company</h4>
              <ul>
                <li>About Us</li>
                <li>Our Vision</li>
                <li>Contact</li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>@2025 Dz-RentIT All rights reserved</p>
          <div className={styles.footerBottomLinks}>
            <span>Privacy</span>
            <span>Terms</span>
            <span>Security</span>
          </div>
        </div>
      </footer>

      {/* Edit Profile Modal */}
      {showEditProfileModal && (
        <div className={styles.modalOverlay} onClick={() => setShowEditProfileModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Edit Profile</h3>
              <button className={styles.modalClose} onClick={() => setShowEditProfileModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.modalField}>
                <label>Name</label>
                <input
                  type="text"
                  value={editProfileData.name}
                  onChange={(e) => setEditProfileData({ ...editProfileData, name: e.target.value })}
                />
              </div>
              <div className={styles.modalField}>
                <label>Gender</label>
                <input
                  type="text"
                  value={editProfileData.gender}
                  onChange={(e) => setEditProfileData({ ...editProfileData, gender: e.target.value })}
                />
              </div>
              <div className={styles.modalField}>
                <label>Birth Date</label>
                <input
                  type="text"
                  value={editProfileData.birthDate}
                  onChange={(e) => setEditProfileData({ ...editProfileData, birthDate: e.target.value })}
                />
              </div>
              <div className={styles.modalField}>
                <label>Address</label>
                <input
                  type="text"
                  value={editProfileData.address}
                  onChange={(e) => setEditProfileData({ ...editProfileData, address: e.target.value })}
                />
              </div>
              <div className={styles.modalField}>
                <label>Email</label>
                <input
                  type="email"
                  value={editProfileData.email}
                  onChange={(e) => setEditProfileData({ ...editProfileData, email: e.target.value })}
                />
              </div>
              <div className={styles.modalField}>
                <label>Phone</label>
                <input
                  type="text"
                  value={editProfileData.phone}
                  onChange={(e) => setEditProfileData({ ...editProfileData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.modalCancelBtn} onClick={() => setShowEditProfileModal(false)}>
                Cancel
              </button>
              <button className={styles.modalSaveBtn} onClick={handleSaveProfile}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Bio Modal */}
      {showEditBioModal && (
        <div className={styles.modalOverlay} onClick={() => setShowEditBioModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Edit Bio</h3>
              <button className={styles.modalClose} onClick={() => setShowEditBioModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <textarea
                className={styles.modalTextarea}
                value={editBioText}
                onChange={(e) => setEditBioText(e.target.value)}
                rows={10}
              />
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.modalCancelBtn} onClick={() => setShowEditBioModal(false)}>
                Cancel
              </button>
              <button className={styles.modalSaveBtn} onClick={handleSaveBio}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
