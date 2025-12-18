
export enum CarStatus {
  Available = 'Available',
  Rented = 'Rented',
  Maintenance = 'Maintenance',
}

export enum BookingStatus {
  Pending = 'Pending',
  Confirmed = 'Confirmed',
  Active = 'Active',
  Completed = 'Completed',
  Cancelled = 'Cancelled',
}

export enum FuelType {
  Petrol = 'Petrol',
  Diesel = 'Diesel',
  Electric = 'Electric',
  Hybrid = 'Hybrid',
}

export enum Transmission {
  Manual = 'Manual',
  Automatic = 'Automatic',
}

export interface HeroSlide {
  id: number;
  image: string;
  name: string;
  category: string;
}

export interface MaintenanceRecord {
  id: string;
  carId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: 'Scheduled' | 'In Progress' | 'Completed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  category: string;
  pricePerDay: number;
  pricePerWeek?: number;
  pricePerMonth?: number;
  deposit: number;
  status: CarStatus;
  imageUrl: string;
  transmission: Transmission;
  fuelType: FuelType;
  seats: number;
  mileageLimit: string;
  features: string[];
  plate: string;
  rating?: number;
}

export interface Review {
  id: string;
  carId: string;
  userId: string; // The name of the reviewer
  bookingId: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Booking {
  id: string;
  carId: string;
  userId: string;
  pickupDate: string;
  dropoffDate: string;
  pickupLocation: string;
  status: BookingStatus;
  totalPrice: number;
  cashDeposit: number;
  cashDue: number;
  createdAt: string;
  // Operational Fields
  startKm?: number;
  endKm?: number;
  startFuel?: string;
  endFuel?: string;
  notes?: string;
}

export interface VerificationRequest {
  id: string;
  name: string;
  email: string;
  docType: string;
  docUrl: string; // Base64 string for demo
  submitted: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  avatarUrl?: string;
  status: 'Verified' | 'Pending' | 'Rejected';
}

export interface KPIData {
  label: string;
  value: string | number;
  trend?: number;
  icon: string;
  color: 'success' | 'warning' | 'info' | 'error' | 'primary';
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  adminName: string;
  timestamp: string;
  category: 'Booking' | 'Fleet' | 'System' | 'Financial' | 'Security';
}