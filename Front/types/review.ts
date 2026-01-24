export interface Review {
  id: string;
  reservationId: string;
  reviewerId: string;
  revieweeId: string;
  itemId: string;
  rating: number; // 1 to 5
  comment?: string;
  reviewType: 'item' | 'owner' | 'renter';
  createdAt: string;
}