export interface Item {
  id: string;
  ownerId: string;
  categoryId: string;
  title: string;
  description: string;
  dailyPrice: number;
  weekendPrice?: number;
  depositAmount?: number;
  address?: string;
  city?: string;
  wilaya?: string;
  latitude?: number;
  longitude?: number;
  condition?: string;
  isAvailable: boolean;
  totalRentals: number;
  ratingAverage: number;
  totalReviews: number;
  createdAt: string;
  updatedAt: string;
  owner?: User;
  category?: Category;
  photos?: ItemPhoto[];
  reviews?: Review[];
}

export interface ItemPhoto {
  id: string;
  itemId: string;
  url: string;
  isPrimary: boolean;
  orderIndex: number;
  createdAt: string;
}