import { createReducer, on } from '@ngrx/store';
import { Product } from '../../models/product';
import * as CartActions from '../actions/cart.actions';

export interface CartState {
  items: Product[];
  loading: boolean;
  error: string | null;
  checkoutLoading: boolean;
}

export const initialState: CartState = {
  items: [],
  loading: false,
  error: null,
  checkoutLoading: false
};

export const cartReducer = createReducer(
  initialState,
  
  // Load Cart
  on(CartActions.loadCart, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(CartActions.loadCartSuccess, (state, { items }) => ({
    ...state,
    items,
    loading: false,
    error: null
  })),
  
  on(CartActions.loadCartFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Add to Cart
  on(CartActions.addToCart, (state) => ({
    ...state,
    loading: true
  })),
  
  on(CartActions.addToCartSuccess, (state, { product }) => ({
    ...state,
    items: [...state.items, product],
    loading: false,
    error: null
  })),
  
  on(CartActions.addToCartFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Remove from Cart
  on(CartActions.removeFromCart, (state) => ({
    ...state,
    loading: true
  })),
  
  on(CartActions.removeFromCartSuccess, (state, { itemId }) => ({
    ...state,
    items: state.items.filter(item => item._id !== itemId),
    loading: false,
    error: null
  })),
  
  on(CartActions.removeFromCartFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Clear Cart
  on(CartActions.clearCart, (state) => ({
    ...state,
    loading: true
  })),
  
  on(CartActions.clearCartSuccess, (state) => ({
    ...state,
    items: [],
    loading: false,
    error: null
  })),
  
  on(CartActions.clearCartFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  
  // Checkout
  on(CartActions.checkout, (state) => ({
    ...state,
    checkoutLoading: true,
    error: null
  })),
  
  on(CartActions.checkoutSuccess, (state) => ({
    ...state,
    items: [],
    checkoutLoading: false,
    error: null
  })),
  
  on(CartActions.checkoutFailure, (state, { error }) => ({
    ...state,
    checkoutLoading: false,
    error
  }))
);
