export interface Reservation {
  id: string;
  itemId: string;
  renterId: string;
  ownerId: string;
  startDate: string; // ISO date string
  endDate: string;   // ISO date string
  status: 'pending' | 'pending_payment' | 'approved' | 'rejected' | 'active' | 'completed' | 'cancelled';
  basePrice: number;
  totalPrice: number;
  discountPercentage?: number;
  depositAmount: number;
  notes?: string;
  cancellationReason?: string;
  approvedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
  item?: Item;
  renter?: User;
  owner?: User;
}