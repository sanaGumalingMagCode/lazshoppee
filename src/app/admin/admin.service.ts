import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Store {
  _id: string;
  name: string;
  description: string;
  owner: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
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
  createdAt: Date;
}

export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Category {
  _id: string;
  name: string;
  description?: string;
  icon?: string;
  isActive: boolean;
}

export interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  pendingStores: number;
  activeStores: number;
  totalCategories: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = '/api/admin';

  constructor(private http: HttpClient) {}

  // Dashboard Stats
  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.apiUrl}/dashboard/stats`);
  }

  // Store Management
  getStores(status?: string): Observable<Store[]> {
    if (status) {
      return this.http.get<Store[]>(`${this.apiUrl}/stores`, { 
        params: { status: status }
      });
    }
    return this.http.get<Store[]>(`${this.apiUrl}/stores`);
  }

  approveStore(storeId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/stores/${storeId}/approve`, {});
  }

  rejectStore(storeId: string, reason: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/stores/${storeId}/reject`, { reason });
  }

  deactivateStore(storeId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/stores/${storeId}/deactivate`, {});
  }

  // User Management
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  deactivateUser(userId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/users/${userId}/deactivate`, {});
  }

  activateUser(userId: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/users/${userId}/activate`, {});
  }

  // Category Management
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  createCategory(category: Partial<Category>): Observable<any> {
    return this.http.post(`${this.apiUrl}/categories`, category);
  }

  updateCategory(categoryId: string, category: Partial<Category>): Observable<any> {
    return this.http.put(`${this.apiUrl}/categories/${categoryId}`, category);
  }

  deleteCategory(categoryId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/categories/${categoryId}`);
  }
}
