import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Store {
  _id: string;
  name: string;
  description: string;
  owner: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
  };
  status: 'pending' | 'approved' | 'rejected' | 'deactivated';
  isActive: boolean;
  contactEmail?: string;
  contactPhone?: string;
  logo?: string;
}

export interface Product {
  _id?: string;
  number: number;
  name: string;
  price: number;
  imageURL: string;
  description?: string;
  stock?: number;
  category?: string;
  store?: string;
  isActive?: boolean;
}

export interface StoreOwnerStats {
  hasStore: boolean;
  storeStatus?: string;
  totalProducts?: number;
  activeProducts?: number;
  store?: Store;
}

@Injectable({
  providedIn: 'root'
})
export class StoreOwnerService {
  private apiUrl = '/api/storeOwner';

  constructor(private http: HttpClient) {}

  // Dashboard Stats
  getDashboardStats(): Observable<StoreOwnerStats> {
    return this.http.get<StoreOwnerStats>(`${this.apiUrl}/dashboard/stats`);
  }

  // Store Management
  createStore(storeData: Partial<Store>): Observable<any> {
    return this.http.post(`${this.apiUrl}/stores`, storeData);
  }

  getMyStore(): Observable<Store> {
    return this.http.get<Store>(`${this.apiUrl}/stores/my-store`);
  }

  updateMyStore(storeData: Partial<Store>): Observable<any> {
    return this.http.put(`${this.apiUrl}/stores/my-store`, storeData);
  }

  // Product Management
  getMyProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products`);
  }

  createProduct(product: Partial<Product>): Observable<any> {
    return this.http.post(`${this.apiUrl}/products`, product);
  }

  updateProduct(productId: string, product: Partial<Product>): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${productId}`, product);
  }

  deleteProduct(productId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${productId}`);
  }
}
