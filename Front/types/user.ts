export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  isEmailVerified: boolean;
  profilePicture?: string;
  averageRating: number;
  totalRatings: number;
  createdAt: string;
  updatedAt: string;
  role: string;
}