import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product.service';
import { CartService } from 'src/app/cart/cart.service';
import { AuthService } from 'src/app/auth/auth.service';
import { Product } from 'src/app/models/product';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  quantity: number = 1;
  addingToCart: boolean = false;
  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(parseInt(id));
    }
  }

  loadProduct(productNumber: number): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.product = products.find(p => p.number === productNumber) || null;
        if (this.product) {
          this.selectedImage = this.product.imageURL;
        }
      },
      error: (err) => {
        console.error('Error loading product:', err);
      }
    });
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product) return;

    this.addingToCart = true;

    // Add to cart multiple times based on quantity
    const addPromises = [];
    for (let i = 0; i < this.quantity; i++) {
      addPromises.push(
        this.cartService.addToCart(this.product).toPromise()
      );
    }

    Promise.all(addPromises)
      .then(() => {
        this.addingToCart = false;
        alert(`${this.quantity} ${this.product!.name} added to cart!`);
        this.quantity = 1;
      })
      .catch((err) => {
        console.error('Error adding to cart:', err);
        this.addingToCart = false;
        alert('Failed to add to cart. Please try again.');
      });
  }

  buyNow(): void {
    this.addToCart();
    setTimeout(() => {
      this.router.navigate(['/cart']);
    }, 500);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  messageStore(): void {
    console.log('=== Message Store Debug (Detail Page) ===');
    console.log('Product:', this.product?.name);
    console.log('Store:', this.product?.store);
    console.log('Store owner type:', typeof this.product?.store?.owner);
    console.log('Store owner value:', this.product?.store?.owner);

    if (!this.authService.isLoggedIn()) {
      alert('Please login to send messages');
      this.router.navigate(['/auth/login']);
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'customer') {
      alert('Only customers can send messages to store owners');
      return;
    }

    if (!this.product?.store) {
      alert('Store information not available for this product');
      return;
    }

    // Get the owner ID - handle both string and object
    let ownerId: string;
    const owner = this.product.store.owner;
    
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

    // Navigate to customer dashboard with message compose params
    this.router.navigate(['/customer/dashboard'], {
      queryParams: {
        tab: 'messages',
        action: 'compose',
        storeId: this.product.store._id,
        storeName: this.product.store.name,
        storeOwnerId: ownerId,
        productName: this.product.name
      }
    });
  }

  canMessageStore(): boolean {
    const currentUser = this.authService.getCurrentUser();
    return this.authService.isLoggedIn() && 
           currentUser?.role === 'customer' &&
           !!this.product?.store;
  }
}
