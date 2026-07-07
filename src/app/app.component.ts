import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from './store/reducers';
import { loadCurrentUser, logout } from './store/actions/auth.actions';
import { selectCurrentUser, selectIsAuthenticated } from './store/selectors/auth.selectors';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'online-selling-app';
  currentUser$: Observable<any>;
  isAuthenticated$: Observable<boolean>;

  constructor(
    private store: Store<AppState>,
    private authService: AuthService
  ) {
    this.currentUser$ = this.store.select(selectCurrentUser);
    this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
  }

  ngOnInit(): void {
    console.log('[AppComponent] Initializing...');
    // Load current user if token exists
    const token = this.authService.getToken();
    if (token) {
      console.log('[AppComponent] Token found, loading current user');
      this.store.dispatch(loadCurrentUser());
    } else {
      console.log('[AppComponent] No token found, skipping user load');
    }
  }

  getDashboardLink(role: string): string {
    switch (role) {
      case 'admin':
        return '/admin/dashboard';
      case 'storeOwner':
        return '/store-owner/dashboard';
      case 'customer':
        return '/customer/dashboard';
      case 'courier':
        return '/courier/dashboard';
      default:
        return '/';
    }
  }

  logout(event: Event): void {
    event.preventDefault();
    // Dispatch logout action
    this.store.dispatch(logout());
  }
}
