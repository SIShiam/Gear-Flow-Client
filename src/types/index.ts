export type UserRole = 'Customer' | 'Owner' | 'Admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  photoURL: string;
  phone?: string;
  address?: string;
  createdAt?: string;
}

export type RentalType = 'Daily' | 'Weekly' | 'Monthly';
export type EquipmentStatus = 'Pending' | 'Approved' | 'Rejected';
export type ConditionType = 'Brand New' | 'Like New' | 'Excellent' | 'Good' | 'Fair';

export interface Equipment {
  _id: string;
  name: string;
  description: string;
  category: string;
  rentalPrice: number;
  rentalType: RentalType;
  location: string;
  availableQuantity: number;
  condition: ConditionType;
  brand: string;
  model: string;
  image: string;
  terms: string;
  status: EquipmentStatus;
  featured?: boolean;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  ownerPhone?: string;
  ownerPhoto?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type BookingPaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Refunded';
export type BookingStatus = 'Pending' | 'Confirmed' | 'Ongoing' | 'Completed' | 'Cancelled';

export interface Booking {
  _id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  contactNumber: string;
  deliveryAddress: string;
  additionalNotes?: string;
  equipmentId: string | Equipment;
  equipmentName: string;
  equipmentImage: string;
  category: string;
  rentalPrice: number;
  rentalType: RentalType;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  rentalStartDate: string;
  rentalEndDate: string;
  rentalDuration: number;
  requiredQuantity: number;
  totalAmount: number;
  paymentStatus: BookingPaymentStatus;
  bookingStatus: BookingStatus;
  transactionId?: string;
  paymentDate?: string;
  createdAt: string;
}

export interface PaymentRecord {
  _id: string;
  bookingId: string;
  customerId: string;
  customerEmail: string;
  ownerId: string;
  amount: number;
  currency: string;
  transactionId: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

export interface Review {
  _id?: string;
  customerName: string;
  customerPhoto: string;
  customerRole: string;
  rating: number;
  comment: string;
  featured?: boolean;
  createdAt?: string;
}

export interface FavoriteItem {
  _id: string;
  customerId: string;
  equipmentId: Equipment;
  createdAt: string;
}

export interface FilterParams {
  search?: string;
  category?: string;
  rentalType?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export interface AdminAnalytics {
  stats: {
    totalUsers: number;
    totalEquipment: number;
    totalBookings: number;
    pendingApprovals: number;
    completedRentals: number;
    totalRevenue: number;
  };
  charts: {
    monthlyStats: Array<{ name: string; bookings: number; revenue: number }>;
    equipmentByCategory: Array<{ name: string; value: number }>;
  };
}

export interface OwnerAnalytics {
  stats: {
    totalEquipment: number;
    pendingEquipment: number;
    totalBookings: number;
    completedRentals: number;
    totalEarnings: number;
  };
  charts: {
    monthlyEarnings: Array<{ name: string; earnings: number; rentals: number }>;
    statusDistribution: Array<{ name: string; value: number }>;
  };
}
