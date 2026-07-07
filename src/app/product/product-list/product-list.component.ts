import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from 'src/app/models/product';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from 'src/app/store/reducers';
import { loadProducts } from 'src/app/store/actions/product.actions';
import { addToCart } from 'src/app/store/actions/cart.actions';
import { selectAllProducts, selectProductsLoading } from 'src/app/store/selectors/product.selectors';
import { selectUserRole } from 'src/app/store/selectors/auth.selectors';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit{

  products$: Observable<Product[]>;
  loading$: Observable<boolean>;
  currentUserRole$: Observable<string | undefined>;
  addingToCart: { [key: number]: boolean } = {}

  constructor(
    private store: Store<AppState>,
    private router: Router
  ){
    this.products$ = this.store.select(selectAllProducts);
    this.loading$ = this.store.select(selectProductsLoading);
    this.currentUserRole$ = this.store.select(selectUserRole);
  }

  ngOnInit(): void {
    // Dispatch action to load products
    this.store.dispatch(loadProducts());
  }

  viewProductDetail(product: Product): void {
    this.router.navigate(['/product', product.number]);
  }

  addToCart(product: Product): void {
    this.addingToCart[product.number] = true;
    
    // Dispatch action to add to cart
    this.store.dispatch(addToCart({ product }));
    
    // Reset the adding state after a short delay (effect handles the actual API call)
    setTimeout(() => {
      this.addingToCart[product.number] = false;
    }, 500);
  }

  messageStore(product: Product, event: Event): void {
    event.stopPropagation(); // Prevent product detail navigation

    console.log('=== Message Store Debug ===');
    console.log('Product:', product.name);
    console.log('Store:', product.store);
    console.log('Store owner type:', typeof product.store?.owner);
    console.log('Store owner value:', product.store?.owner);

    // Check if product has store info
    if (!product.store || !product.store.owner) {
      alert('Store information not available for this product');
      return;
    }

    // Get the owner ID - handle both string and object
    let ownerId: string;
    const owner = product.store.owner;
    
    if (typeof owner === 'string') {
      ownerId = owner;
      console.log('Owner is string:', ownerId);
    } else if (owner && typeof owner === 'object') {
      // Check if it has _id property
      if ('_id' in owner) {
        ownerId = (owner as any)._id;
        console.log('Owner is object with _id:', ownerId);
      } else {
        console.error('Owner object has no _id:', owner);
        alert('Store owner information is invalid');
        return;
      }
    } else {
      console.error('Invalid owner type:', typeof owner, owner);
      alert('Store owner information is invalid');
      return;
    }

    console.log('Final owner ID:', ownerId);

    // Navigate to customer dashboard messages tab with pre-filled data
    this.router.navigate(['/customer/dashboard'], {
      queryParams: {
        tab: 'messages',
        action: 'compose',
        storeId: product.store._id,
        storeName: product.store.name,
        storeOwnerId: ownerId,
        productName: product.name
      }
    });
  }

  canMessageStore(product: Product, currentUserRole: string | null | undefined): boolean {
    // Only customers can message stores, and product must have store info
    return currentUserRole === 'customer' && 
           !!product.store && 
           !!product.store.owner;
  }

  onImageError(event: any): void {
    // Prevent infinite loop if placeholder also fails
    if (event.target.src.includes('placeholder.jpg')) {
      console.error('Placeholder image also failed to load');
      event.target.style.display = 'none'; // Hide broken image
      return;
    }
    
    // Use a placeholder image if the product image fails to load
    console.warn('Failed to load product image:', event.target.src);
    event.target.src = '/assets/images/placeholder.jpg';
  }

  isAddingToCart(productNumber: number): boolean {
    return this.addingToCart[productNumber] || false;
  }

}
