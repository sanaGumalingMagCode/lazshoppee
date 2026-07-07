import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product';

// Load Cart
export const loadCart = createAction('[Cart] Load Cart');

export const loadCartSuccess = createAction(
  '[Cart] Load Cart Success',
  props<{ items: Product[] }>()
);

export const loadCartFailure = createAction(
  '[Cart] Load Cart Failure',
  props<{ error: string }>()
);

// Add to Cart
export const addToCart = createAction(
  '[Cart] Add to Cart',
  props<{ product: Product }>()
);

export const addToCartSuccess = createAction(
  '[Cart] Add to Cart Success',
  props<{ product: Product }>()
);

export const addToCartFailure = createAction(
  '[Cart] Add to Cart Failure',
  props<{ error: string }>()
);

// Remove from Cart
export const removeFromCart = createAction(
  '[Cart] Remove from Cart',
  props<{ itemId: string }>()
);

export const removeFromCartSuccess = createAction(
  '[Cart] Remove from Cart Success',
  props<{ itemId: string }>()
);

export const removeFromCartFailure = createAction(
  '[Cart] Remove from Cart Failure',
  props<{ error: string }>()
);

// Clear Cart
export const clearCart = createAction('[Cart] Clear Cart');

export const clearCartSuccess = createAction('[Cart] Clear Cart Success');

export const clearCartFailure = createAction(
  '[Cart] Clear Cart Failure',
  props<{ error: string }>()
);

// Checkout
export const checkout = createAction(
  '[Cart] Checkout',
  props<{ checkoutData: any }>()
);

export const checkoutSuccess = createAction(
  '[Cart] Checkout Success',
  props<{ orderId: string }>()
);

export const checkoutFailure = createAction(
  '[Cart] Checkout Failure',
  props<{ error: string }>()
);
