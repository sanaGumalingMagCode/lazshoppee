import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CustomerProfile {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  role: string;
  isActive: boolean;
}

export interface Order {
  _id: string;
  customer: string;
  items: {
    product: any;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  // Courier tracking fields
  trackingNumber?: string;
  deliveryStatus?: string;
  trackingHistory?: Array<{
    status: string;
    location?: string;
    notes?: string;
    timestamp: Date;
    updatedBy?: string;
  }>;
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  deliveryProof?: {
    photo?: string;
    signature?: string;
    receivedBy?: string;
  };
}

export interface CustomerStats {
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private apiUrl = '/api/customer';

  constructor(private http: HttpClient) {}

  // Dashboard Stats
  getDashboardStats(): Observable<CustomerStats> {
    return this.http.get<CustomerStats>(`${this.apiUrl}/dashboard/stats`);
  }

  // Profile Management
  getProfile(): Observable<CustomerProfile> {
    return this.http.get<CustomerProfile>(`${this.apiUrl}/profile`);
  }

  updateProfile(profile: Partial<CustomerProfile>): Observable<any> {
    return this.http.put(`${this.apiUrl}/profile`, profile);
  }

  deleteAccount(): Observable<any> {
    return this.http.delete(`${this.apiUrl}/account`);
  }

  // Order Management
  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/orders`);
  }

  getOrder(orderId: string): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/orders/${orderId}`);
  }

  createOrder(orderData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/orders`, orderData);
  }

  cancelOrder(orderId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/orders/${orderId}/cancel`, {});
  }
}
