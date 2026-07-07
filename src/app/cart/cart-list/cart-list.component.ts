import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from 'src/app/models/product';
import { AppState } from 'src/app/store/reducers';
import { loadCart, removeFromCart, clearCart, checkout } from 'src/app/store/actions/cart.actions';
import { selectCartItems, selectCartTotal, selectCartLoading, selectCheckoutLoading } from 'src/app/store/selectors/cart.selectors';

@Component({
  selector: 'app-cart-list',
  templateUrl: './cart-list.component.html',
  styleUrls: ['./cart-list.component.css']
})
export class CartListComponent implements OnInit {

  cartItems$: Observable<Product[]>;
  totalPrice$: Observable<number>;
  loading$: Observable<boolean>;
  checkoutLoading$: Observable<boolean>;
  removingItem: { [key: string]: boolean } = {}
  showCheckoutForm = false
  shippingAddress = {
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Philippines'
  }
  paymentMethod = 'Cash on Delivery'
  notes = ''
  
  constructor(
    private store: Store<AppState>,
    private snackBar: MatSnackBar
  ){
    this.cartItems$ = this.store.select(selectCartItems);
    this.totalPrice$ = this.store.select(selectCartTotal);
    this.loading$ = this.store.select(selectCartLoading);
    this.checkoutLoading$ = this.store.select(selectCheckoutLoading);
  }

  ngOnInit(): void {
    // Dispatch action to load cart items
    this.store.dispatch(loadCart());
  }

  removeFromCart(item: Product): void {
    if (!item._id) {
      this.snackBar.open('Cannot remove item: Invalid ID', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });
      return;
    }

    this.removingItem[item._id] = true;

    // Dispatch action to remove from cart
    this.store.dispatch(removeFromCart({ itemId: item._id }));

    // Reset the removing state after a short delay
    setTimeout(() => {
      this.removingItem[item._id!] = false;
    }, 500);
  }

  isRemoving(itemId: string | undefined): boolean {
    return itemId ? (this.removingItem[itemId] || false) : false;
  }

  clearCart(): void {
    // Dispatch action to clear cart
    this.store.dispatch(clearCart());
  }

  checkOut(): void {
    // Show checkout form instead of directly checking out
    this.showCheckoutForm = true;
  }

  cancelCheckout(): void {
    this.showCheckoutForm = false;
  }

  confirmCheckout(): void {
    // Validate shipping address
    if (!this.shippingAddress.street || !this.shippingAddress.city) {
      this.snackBar.open('Please fill in shipping address', 'Close', {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom'
      });
      return;
    }

    const checkoutData = {
      shippingAddress: this.shippingAddress,
      paymentMethod: this.paymentMethod,
      notes: this.notes
    };

    // Dispatch checkout action
    this.store.dispatch(checkout({ checkoutData }));
    
    // Hide form and reset (effect handles success notification)
    this.showCheckoutForm = false;
    this.shippingAddress = {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Philippines'
    };
    this.notes = '';
  }
}