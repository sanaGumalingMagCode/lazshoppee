import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap, tap } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { CartService } from '../../cart/cart.service';
import * as CartActions from '../actions/cart.actions';

@Injectable()
export class CartEffects {
  
  loadCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.loadCart),
      switchMap(() =>
        this.cartService.getCartItems().pipe(
          map(items => CartActions.loadCartSuccess({ items })),
          catchError(error => of(CartActions.loadCartFailure({ error: error.message })))
        )
      )
    )
  );

  addToCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCart),
      switchMap(({ product }) =>
        this.cartService.addToCart(product).pipe(
          map(product => CartActions.addToCartSuccess({ product })),
          catchError(error => of(CartActions.addToCartFailure({ error: error.message })))
        )
      )
    )
  );

  addToCartSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCartSuccess),
      tap(() => {
        this.snackBar.open('Added to cart!', 'Close', {
          duration: 2000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
      })
    ),
    { dispatch: false }
  );

  removeFromCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.removeFromCart),
      switchMap(({ itemId }) =>
        this.cartService.removeFromCart(itemId).pipe(
          map(() => CartActions.removeFromCartSuccess({ itemId })),
          catchError(error => of(CartActions.removeFromCartFailure({ error: error.message })))
        )
      )
    )
  );

  clearCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.clearCart),
      switchMap(() =>
        this.cartService.clearCart().pipe(
          map(() => CartActions.clearCartSuccess()),
          catchError(error => of(CartActions.clearCartFailure({ error: error.message })))
        )
      )
    )
  );

  checkout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.checkout),
      switchMap(({ checkoutData }) =>
        this.cartService.checkout(checkoutData).pipe(
          map((response: any) => CartActions.checkoutSuccess({ orderId: response.orderId })),
          catchError(error => of(CartActions.checkoutFailure({ error: error.message })))
        )
      )
    )
  );

  checkoutSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.checkoutSuccess),
      tap(() => {
        this.snackBar.open('Order placed successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom'
        });
        // Navigate to customer dashboard
        this.router.navigate(['/customer/dashboard']);
      })
    ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private cartService: CartService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}
}
