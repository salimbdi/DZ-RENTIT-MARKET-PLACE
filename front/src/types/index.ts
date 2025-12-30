export interface Item {
  id: number
  image: string
  title: string
  category: string
  rating: number
  price: number
  location: string
  description?: string
  rentals?: number
  owner?: {
    name: string
    avatar: string
    rating: number
    rentals: number
  }
  popular?: boolean
}

export interface Category {
  id: string
  label: string
  icon: string
}

export type PageName =
  | "home"
  | "login"
  | "signup"
  | "how-it-works"
  | "guarantee"
  | "faq"
  | "contact"
  | "marketplace"
  | "item-details"
  | "dashboard"
  | "dashboard-overview"
  | "dashboard-my-items"
  | "dashboard-add-item"
  | "dashboard-my-rentals"
  | "dashboard-notifications"
  | "dashboard-messages"
  | "dashboard-settings"
  | "profile"

export type SortOption = "newest" | "price-low" | "price-high" | "rating" | "relevant"

export interface MarketplaceFilters {
  category: string
  minPrice: number
  maxPrice: number
  location: string
  minRating: number | null
  startDate: string
  endDate: string
}

export interface RentalRequest {
  id: number
  item: Item
  renter: {
    name: string
    avatar: string
    rating: number
  }
  startDate: string
  endDate: string
  status: "pending" | "accepted" | "declined"
  totalPrice: number
  requestDate: string
}

export interface Notification {
  id: number
  type: "rental" | "message" | "review" | "system"
  title: string
  message: string
  date: string
  read: boolean
}
