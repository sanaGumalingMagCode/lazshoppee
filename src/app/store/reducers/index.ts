import { ActionReducerMap } from '@ngrx/store';
import { productReducer, ProductState } from './product.reducer';
import { cartReducer, CartState } from './cart.reducer';
import { authReducer, AuthState } from './auth.reducer';

export interface AppState {
  products: ProductState;
  cart: CartState;
  auth: AuthState;
}

export const reducers: ActionReducerMap<AppState> = {
  products: productReducer,
  cart: cartReducer,
  auth: authReducer
};
