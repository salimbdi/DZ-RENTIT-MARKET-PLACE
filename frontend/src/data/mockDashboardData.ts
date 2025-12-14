export interface DashboardItem {
  id: number
  image: string
  title: string
  category: string
  price: number
  status: "active" | "rented" | "inactive"
  rentals: number
  rating: number
}

export interface RentalRequest {
  id: number
  item: {
    title: string
    image: string
  }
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
  type: string
  message: string
  time: string
  read: boolean
}

export const myItems: DashboardItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1606980624941-c3e6c9a3a11e?w=300",
    title: "Canon EOS R5 Camera",
    category: "Photography",
    price: 8500,
    status: "active",
    rentals: 24,
    rating: 4.8,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300",
    title: "DJI Mavic 3 Drone",
    category: "Drones",
    price: 12000,
    status: "active",
    rentals: 18,
    rating: 4.9,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300",
    title: "Sony A7 III Camera",
    category: "Photography",
    price: 7500,
    status: "rented",
    rentals: 31,
    rating: 4.7,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1551817958-d9d86fb29431?w=300",
    title: "GoPro Hero 11",
    category: "Action Cameras",
    price: 4500,
    status: "active",
    rentals: 42,
    rating: 4.6,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300",
    title: "MacBook Pro 16-inch",
    category: "Laptops",
    price: 9500,
    status: "inactive",
    rentals: 15,
    rating: 4.9,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300",
    title: "Nintendo Switch OLED",
    category: "Gaming",
    price: 3500,
    status: "active",
    rentals: 28,
    rating: 4.8,
  },
]

export const rentalRequests: RentalRequest[] = [
  {
    id: 1,
    item: {
      title: "Canon EOS R5 Camera",
      image: "https://images.unsplash.com/photo-1606980624941-c3e6c9a3a11e?w=300",
    },
    renter: {
      name: "Sarah Johnson",
      avatar: "SJ",
      rating: 4.8,
    },
    startDate: "2024-01-20",
    endDate: "2024-01-25",
    status: "pending",
    totalPrice: 42500,
    requestDate: "2024-01-15",
  },
  {
    id: 2,
    item: {
      title: "DJI Mavic 3 Drone",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300",
    },
    renter: {
      name: "Mike Chen",
      avatar: "MC",
      rating: 4.9,
    },
    startDate: "2024-01-18",
    endDate: "2024-01-22",
    status: "accepted",
    totalPrice: 48000,
    requestDate: "2024-01-14",
  },
  {
    id: 3,
    item: {
      title: "Sony A7 III Camera",
      image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300",
    },
    renter: {
      name: "Emma Wilson",
      avatar: "EW",
      rating: 4.7,
    },
    startDate: "2024-01-16",
    endDate: "2024-01-19",
    status: "pending",
    totalPrice: 22500,
    requestDate: "2024-01-13",
  },
  {
    id: 4,
    item: {
      title: "GoPro Hero 11",
      image: "https://images.unsplash.com/photo-1551817958-d9d86fb29431?w=300",
    },
    renter: {
      name: "James Brown",
      avatar: "JB",
      rating: 4.6,
    },
    startDate: "2024-01-10",
    endDate: "2024-01-15",
    status: "declined",
    totalPrice: 22500,
    requestDate: "2024-01-08",
  },
]

export const notifications: Notification[] = [
  {
    id: 1,
    type: "rental",
    message: "New rental request for Canon EOS R5",
    time: "2 hours ago",
    read: false,
  },
  {
    id: 2,
    type: "message",
    message: "Mike Chen sent you a message",
    time: "5 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "review",
    message: "Emma Wilson left you a 5-star review",
    time: "1 day ago",
    read: true,
  },
  {
    id: 4,
    type: "rental",
    message: "Your GoPro Hero 11 was rented",
    time: "2 days ago",
    read: true,
  },
  {
    id: 5,
    type: "payment",
    message: "Payment received: 12,000 DZ",
    time: "3 days ago",
    read: true,
  },
]
