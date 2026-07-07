import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CourierStats {
  totalDeliveries: number;
  completedDeliveries: number;
  activeDeliveries: number;
  failedDeliveries: number;
  successRate: string;
}

export interface DeliveryProof {
  photo?: string;
  signature?: string;
  receivedBy: string;
}

export interface TrackingUpdate {
  status: string;
  location?: string;
  notes?: string;
  timestamp: Date;
  updatedBy: string;
}

export interface CourierOrder {
  _id: string;
  customer: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
    address?: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
  };
  items: Array<{
    product: {
      _id: string;
      name: string;
      imageUrl: string;
    };
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  status: string;
  deliveryStatus: string;
  trackingNumber?: string;
  trackingHistory: TrackingUpdate[];
  estimatedDelivery?: Date;
  actualDelivery?: Date;
  deliveryProof?: DeliveryProof;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

@Injectable({
  providedIn: 'root'
})
export class CourierService {
  private apiUrl = '/api/courier';

  constructor(private http: HttpClient) {}

  // Get courier dashboard stats
  getStats(): Observable<CourierStats> {
    return this.http.get<CourierStats>(`${this.apiUrl}/stats`);
  }

  // Get orders assigned to this courier
  getMyOrders(): Observable<CourierOrder[]> {
    return this.http.get<CourierOrder[]>(`${this.apiUrl}/orders`);
  }

  // Get available orders (not assigned to any courier)
  getAvailableOrders(): Observable<CourierOrder[]> {
    return this.http.get<CourierOrder[]>(`${this.apiUrl}/orders/available`);
  }

  // Accept/claim an order
  acceptOrder(orderId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/orders/${orderId}/accept`, {});
  }

  // Update delivery status
  updateStatus(orderId: string, data: {
    deliveryStatus: string;
    location?: string;
    notes?: string;
    estimatedDelivery?: string;
  }): Observable<any> {
    return this.http.put(`${this.apiUrl}/orders/${orderId}/status`, data);
  }

  // Add tracking update
  addTrackingUpdate(orderId: string, data: {
    location: string;
    notes?: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/orders/${orderId}/tracking`, data);
  }

  // Upload delivery proof
  confirmDelivery(orderId: string, data: {
    receivedBy: string;
    signature?: string;
    photo?: string;
    notes?: string;
  }): Observable<any> {
    return this.http.put(`${this.apiUrl}/orders/${orderId}/proof`, data);
  }
}
