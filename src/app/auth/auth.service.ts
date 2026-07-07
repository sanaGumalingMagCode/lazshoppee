import { Injectable, Injector } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'customer' | 'storeOwner' | 'courier';
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl + '/auth';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  private _router?: Router;

  constructor(
    private http: HttpClient,
    private injector: Injector
  ) {
    // Don't call loadCurrentUser here - it causes circular dependency
    // It will be called by app.component after Angular initializes
  }

  // Lazy inject Router to avoid circular dependency
  private get router(): Router {
    if (!this._router) {
      this._router = this.injector.get(Router);
    }
    return this._router;
  }

  register(userData: any): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, userData).pipe(
      tap(response => {
        this.setToken(response.token);
        this.currentUserSubject.next(response.user);
      })
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(response => {
        this.setToken(response.token);
        this.currentUserSubject.next(response.user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  loadCurrentUser(): void {
    const token = this.getToken();
    if (!token) {
      console.log('[AuthService] No token found, skipping user load');
      return;
    }

    console.log('[AuthService] Loading current user from API...');
    this.http.get<User>(`${this.apiUrl}/me`).subscribe({
      next: (user) => {
        this.currentUserSubject.next(user);
        console.log('[AuthService] Current user loaded:', user.email, `(${user.role})`);
      },
      error: (err) => {
        console.log('[AuthService] Error loading current user:', err.status);
        // Only log errors that aren't expected
        if (err.status === 401 || err.status === 403) {
          // Expected when token is invalid/expired - just clear it silently
          console.log('[AuthService] Token invalid, clearing...');
          localStorage.removeItem('token');
          this.currentUserSubject.next(null);
        } else {
          // Unexpected error - log it
          console.error('[AuthService] Unexpected error:', err.status, err.message);
        }
      }
    });
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }
}
