# NgRx Quick Reference Guide

## Common NgRx Patterns

### 1. Component Setup

```typescript
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from 'src/app/store/reducers';
import { selectAllProducts } from 'src/app/store/selectors/product.selectors';
import { loadProducts } from 'src/app/store/actions/product.actions';

export class MyComponent implements OnInit {
  products$: Observable<Product[]>;
  
  constructor(private store: Store<AppState>) {
    this.products$ = this.store.select(selectAllProducts);
  }
  
  ngOnInit() {
    this.store.dispatch(loadProducts());
  }
}
```

### 2. Template with Async Pipe

```html
<!-- Loading State -->
<div *ngIf="loading$ | async">Loading...</div>

<!-- Data Display -->
<div *ngFor="let item of (items$ | async)">
  {{ item.name }}
</div>

<!-- Conditional Display -->
<div *ngIf="(isAuthenticated$ | async)">
  Welcome, {{ (currentUser$ | async)?.name }}
</div>
```

### 3. Dispatching Actions

```typescript
// Simple action
this.store.dispatch(loadProducts());

// Action with payload
this.store.dispatch(addToCart({ product }));

// Action with multiple properties
this.store.dispatch(login({ email, password }));

// Action with complex data
this.store.dispatch(checkout({ 
  checkoutData: {
    shippingAddress: {...},
    paymentMethod: 'Cash on Delivery'
  }
}));
```

### 4. Selecting State

```typescript
// Select entire feature state
this.products$ = this.store.select(selectAllProducts);

// Select specific property
this.loading$ = this.store.select(selectProductsLoading);

// Select computed value
this.total$ = this.store.select(selectCartTotal);

// Select with parameters
this.product$ = this.store.select(selectProductById(productId));
```

### 5. Subscribe Once Pattern

```typescript
// Get current value without keeping subscription
this.store.select(selectCurrentUser)
  .pipe(take(1))
  .subscribe(user => {
    console.log('Current user:', user);
  });
```

---

## Available Actions

### Products
```typescript
loadProducts()                    // Load all products
loadProductsSuccess({ products }) // Internal: Success
loadProductsFailure({ error })    // Internal: Error
```

### Cart
```typescript
loadCart()                        // Load cart items
addToCart({ product })            // Add product to cart
removeFromCart({ itemId })        // Remove item from cart
clearCart()                       // Clear all items
checkout({ checkoutData })        // Process checkout
```

### Auth
```typescript
login({ email, password })        // Login user
logout()                          // Logout user
loadCurrentUser()                 // Load user from token
```

---

## Available Selectors

### Product Selectors
```typescript
selectAllProducts         // Product[]
selectSelectedProduct     // Product | null
selectProductsLoading     // boolean
selectProductsError       // string | null
selectProductById(id)     // Product | undefined
```

### Cart Selectors
```typescript
selectCartItems           // Product[]
selectCartLoading         // boolean
selectCartError           // string | null
selectCheckoutLoading     // boolean
selectCartItemCount       // number
selectCartTotal           // number
```

### Auth Selectors
```typescript
selectCurrentUser         // User | null
selectAuthToken           // string | null
selectIsAuthenticated     // boolean
selectAuthLoading         // boolean
selectAuthError           // string | null
selectUserRole            // string | undefined
```

---

## Redux DevTools Commands

### Browser Console
```javascript
// Get current state
$ngRedux.getState()

// Check if DevTools connected
window.__REDUX_DEVTOOLS_EXTENSION__

// Time-travel to specific action
// Use DevTools UI slider
```

### DevTools Features
1. **Inspector** - View current state tree
2. **Log Monitor** - See all dispatched actions
3. **Diff** - See state changes between actions
4. **Trace** - See action call stack
5. **Time Travel** - Replay actions step by step

---

## Common Patterns

### Loading Pattern
```typescript
// Component
loading$: Observable<boolean>;
items$: Observable<Item[]>;

constructor(private store: Store<AppState>) {
  this.loading$ = this.store.select(selectItemsLoading);
  this.items$ = this.store.select(selectAllItems);
}

// Template
<div *ngIf="loading$ | async">
  <mat-spinner></mat-spinner>
</div>
<div *ngIf="!(loading$ | async)">
  <div *ngFor="let item of (items$ | async)">...</div>
</div>
```

### Error Handling Pattern
```typescript
// Component
error$: Observable<string | null>;

constructor(private store: Store<AppState>) {
  this.error$ = this.store.select(selectItemsError);
}

// Template
<div *ngIf="error$ | async as error" class="error">
  {{ error }}
</div>
```

### Button Loading Pattern
```typescript
// Component
submitting$: Observable<boolean>;

submitForm() {
  this.store.dispatch(submitFormAction({ data }));
}

// Template
<button [disabled]="submitting$ | async">
  <span *ngIf="!(submitting$ | async)">Submit</span>
  <span *ngIf="submitting$ | async">Submitting...</span>
</button>
```

### Conditional Rendering Pattern
```typescript
// Component
isAuthenticated$: Observable<boolean>;
currentUser$: Observable<User | null>;

constructor(private store: Store<AppState>) {
  this.isAuthenticated$ = this.store.select(selectIsAuthenticated);
  this.currentUser$ = this.store.select(selectCurrentUser);
}

// Template
<div *ngIf="isAuthenticated$ | async; else loginLink">
  Hello, {{ (currentUser$ | async)?.name }}
</div>
<ng-template #loginLink>
  <a routerLink="/auth/login">Login</a>
</ng-template>
```

---

## Debugging Tips

### 1. Action Not Dispatching
```typescript
// Add console.log before dispatch
console.log('Dispatching action:', action);
this.store.dispatch(action);

// Check Redux DevTools log monitor
// Action should appear in timeline
```

### 2. State Not Updating
```typescript
// Check if reducer handles the action
// Look for action type in reducer switch/if statement

// Check Redux DevTools diff view
// See what changed between actions
```

### 3. Effect Not Working
```typescript
// Verify effect is registered in EffectsModule
EffectsModule.forRoot([MyEffects])

// Check effect has correct action type
ofType(MyActions.myAction)

// Add tap operator to debug
tap(() => console.log('Effect triggered'))
```

### 4. Selector Not Returning Data
```typescript
// Check feature key matches
createFeatureSelector<State>('products') // Key must match StoreModule.forRoot

// Check selector chain
// Parent selector must return correct data

// Log selector output
this.store.select(mySelector).subscribe(data => {
  console.log('Selector data:', data);
});
```

---

## Best Practices

1. **Always use async pipe** - Prevents memory leaks
2. **Dispatch actions early** - In ngOnInit or constructor
3. **Keep effects simple** - One effect per action type
4. **Use selectors** - Don't select state slices directly
5. **Immutable updates** - Never mutate state in reducers
6. **Error boundaries** - Always handle errors in effects
7. **Type everything** - Use TypeScript for actions, state, selectors
8. **Test your store** - Write unit tests for critical paths

---

## Performance Tips

1. **Memoized Selectors** - Selectors cache results automatically
2. **OnPush Strategy** - Use with async pipe for better performance
3. **Lazy Loading** - Load feature stores when needed
4. **Entity Adapter** - Normalize state for large datasets
5. **Track By** - Use trackBy in ngFor with async pipe

```typescript
// Component
trackById(index: number, item: Product) {
  return item._id;
}

// Template
<div *ngFor="let product of (products$ | async); trackBy: trackById">
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Cannot read property of undefined" | Use optional chaining `?.` or null checks |
| Effects not firing | Check EffectsModule.forRoot registration |
| Actions not in DevTools | Ensure StoreDevtoolsModule is imported |
| State reset on refresh | Implement state persistence with localStorage |
| Selector returning stale data | Check if selector is memoized correctly |
| Multiple API calls | Use shareReplay() or cache in effect |

---

## Quick Commands

```bash
# Build project
ng build

# Serve with watch
ng serve

# Run tests
ng test

# Check bundle size
ng build --stats-json
npx webpack-bundle-analyzer dist/stats.json
```

---

**Remember**: NgRx follows a unidirectional data flow:
1. Component dispatches Action
2. Effect handles side effects (API calls)
3. Effect dispatches Success/Failure Action
4. Reducer updates State
5. Selector returns new State
6. Component re-renders with new data

🎯 Keep this pattern consistent throughout your app!
