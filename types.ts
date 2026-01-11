export enum UserRole {
  INDIVIDUAL = 'INDIVIDUAL',
  BUSINESS = 'BUSINESS'
}

export enum ShipmentStatus {
  DRAFT = 'Draft',
  PENDING = 'Pending',
  IN_TRANSIT = 'In Transit',
  DELIVERED = 'Delivered',
  EXCEPTION = 'Exception',
  CANCELLED = 'Cancelled'
}

export enum OrderStatus {
  NEW = 'New',
  PROCESSING = 'Processing',
  READY_TO_SHIP = 'Ready to Ship',
  SHIPPED = 'Shipped',
  COMPLETED = 'Completed'
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  companyName?: string;
  isVerified?: boolean;
}

export interface Address {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Shipment {
  id: string;
  trackingNumber: string;
  status: ShipmentStatus;
  origin: string;
  destination: string;
  carrier: string;
  service: string;
  cost: number;
  dateCreated: string;
  estimatedDelivery: string;
  orderId?: string; // Optional link to an order
}

export interface Order {
  id: string;
  customerName: string;
  status: OrderStatus;
  totalValue: number;
  items: number;
  dateCreated: string;
  shipmentId?: string; // Optional link to a shipment
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  location: string;
  unitPrice: number;
}

export interface CarrierRate {
  carrier: string;
  service: string;
  price: number;
  days: number;
  logo: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Member' | 'Viewer';
  status: 'Active' | 'Invited';
}