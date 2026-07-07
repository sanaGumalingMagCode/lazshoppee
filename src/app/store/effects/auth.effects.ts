import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap, take } from 'rxjs/operators';
import { AuthService } from '../../auth/auth.service';
import * as AuthActions from '../actions/auth.actions';

@Injectable()
export class AuthEffects {
  
  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      tap(({ email }) => console.log('[Auth Effect] Login attempt for:', email)),
      switchMap(({ email, password }) =>
        this.authService.login(email, password).pipe(
          tap(response => console.log('[Auth Effect] Login response:', response)),
          map(response => {
            console.log('[Auth Effect] Dispatching loginSuccess');
            return AuthActions.loginSuccess({ 
              user: response.user, 
              token: response.token 
            });
          }),
          catchError(error => {
            console.error('[Auth Effect] Login error:', error);
            return of(AuthActions.loginFailure({ error: error.message }));
          })
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(({ user }) => {
        console.log('[Auth Effect] Login successful for:', user.email, 'Role:', user.role);
        // Navigate based on role
        if (user.role === 'admin') {
          console.log('[Auth Effect] Navigating to /admin/dashboard');
          this.router.navigate(['/admin/dashboard']);
        } else if (user.role === 'storeOwner') {
          console.log('[Auth Effect] Navigating to /store-owner/dashboard');
          this.router.navigate(['/store-owner/dashboard']);
        } else if (user.role === 'customer') {
          console.log('[Auth Effect] Navigating to /customer/dashboard');
          this.router.navigate(['/customer/dashboard']);
        } else if (user.role === 'courier') {
          console.log('[Auth Effect] Navigating to /courier/dashboard');
          this.router.navigate(['/courier/dashboard']);
        } else {
          console.log('[Auth Effect] Navigating to /products');
          this.router.navigate(['/products']);
        }
      })
    ),
    { dispatch: false }
  );

  register$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.register),
      switchMap(({ userData }) =>
        this.authService.register(userData).pipe(
          map(response => AuthActions.registerSuccess({ 
            user: response.user, 
            token: response.token 
          })),
          catchError(error => of(AuthActions.registerFailure({ error: error.message })))
        )
      )
    )
  );

  registerSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.registerSuccess),
      tap(({ user }) => {
        // Navigate based on role
        if (user.role === 'customer') {
          this.router.navigate(['/customer/dashboard']);
        } else {
          this.router.navigate(['/products']);
        }
      })
    ),
    { dispatch: false }
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        localStorage.removeItem('token');
        this.router.navigate(['/auth/login']);
      }),
      map(() => AuthActions.logoutSuccess())
    )
  );

  loadCurrentUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadCurrentUser),
      tap(() => {
        // Just call the service method - it will update currentUserSubject
        this.authService.loadCurrentUser();
      })
    ),
    { dispatch: false } // Don't dispatch any actions - service handles it
  );

  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private router: Router
  ) {}
}
