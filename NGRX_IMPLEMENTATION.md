# NgRx v16 Implementation Guide

## Overview
This project now uses **NgRx v16** for state management, providing a centralized, reactive store for managing application state. The implementation follows best practices with Actions, Reducers, Effects, and Selectors.

## Store Architecture

### State Structure
```typescript
AppState {
  products: ProductState;
  cart: CartState;
  auth: AuthState;
}
```

### Features Implemented
1. **Product Management** - Loading and displaying products
2. **Cart Management** - Add, remove, clear cart items and checkout
3. **Authentication** - Login, logout, and user session management

## File Structure

```
src/app/store/
├── actions/
│   ├── product.actions.ts    # Product-related actions
│   ├── cart.actions.ts        # Cart-related actions
│   └── auth.actions.ts        # Authentication actions
├── reducers/
│   ├── index.ts               # Root state & combined reducers
│   ├── product.reducer.ts     # Product state management
│   ├── cart.reducer.ts        # Cart state management
│   └── auth.reducer.ts        # Auth state management
├── effects/
│   ├── product.effects.ts     # Product side effects (API calls)
│   ├── cart.effects.ts        # Cart side effects (API calls)
│   └── auth.effects.ts        # Auth side effects (API calls, navigation)
└── selectors/
    ├── product.selectors.ts   # Product state selectors
    ├── cart.selectors.ts      # Cart state selectors
    └── auth.selectors.ts      # Auth state selectors
```

## Components Updated

### 1. Product List Component
**Path**: `src/app/product/product-list/product-list.component.ts`

**Changes**:
- Replaced direct service calls with Store dispatch/select
- Uses observables with async pipe for reactive updates
- Dispatches `loadProducts()` on init
- Dispatches `addToCart()` when adding products

**Usage**:
```typescript
// Component loads products on init
ngOnInit() {
  this.store.dispatch(loadProducts());
}

// Template uses async pipe
<div *ngFor="let product of (products$ | async)">
```

### 2. Cart List Component
**Path**: `src/app/cart/cart-list/cart-list.component.ts`

**Changes**:
- Replaced CartService calls with Store actions
- Uses selectors for cart items and total price
- Dispatches actions: `loadCart()`, `removeFromCart()`, `clearCart()`, `checkout()`

**Usage**:
```typescript
// Load cart items
this.store.dispatch(loadCart());

// Remove item
this.store.dispatch(removeFromCart({ itemId }));

// Checkout
this.store.dispatch(checkout({ checkoutData }));
```

### 3. Login Component
**Path**: `src/app/auth/login/login.component.ts`

**Changes**:
- Replaced AuthService login with Store dispatch
- Listens to auth state changes for navigation
- Uses observables for loading and error states

**Usage**:
```typescript
// Dispatch login action
this.store.dispatch(login({ email, password }));

// Subscribe to user changes for navigation
this.store.select(selectCurrentUser).subscribe(user => {
  if (user) {
    // Navigate based on role
  }
});
```

### 4. App Component
**Path**: `src/app/app.component.ts`

**Changes**:
- Dispatches `loadCurrentUser()` on init if token exists
- Dispatches `logout()` action instead of direct service call
- Uses selectors for current user and auth state

## Actions Available

### Product Actions
```typescript
loadProducts()                              // Load all products
loadProductsSuccess({ products })           // Success with products
loadProductsFailure({ error })              // Failure with error
loadProduct({ id })                         // Load single product
loadProductSuccess({ product })             // Success with product
loadProductFailure({ error })               // Failure with error
```

### Cart Actions
```typescript
loadCart()                                  // Load cart items
loadCartSuccess({ items })                  // Success with items
loadCartFailure({ error })                  // Failure with error
addToCart({ product })                      // Add product to cart
addToCartSuccess({ product })               // Success
addToCartFailure({ error })                 // Failure
removeFromCart({ itemId })                  // Remove item from cart
removeFromCartSuccess({ itemId })           // Success
removeFromCartFailure({ error })            // Failure
clearCart()                                 // Clear all cart items
clearCartSuccess()                          // Success
clearCartFailure({ error })                 // Failure
checkout({ checkoutData })                  // Checkout cart
checkoutSuccess({ orderId })                // Success with order ID
checkoutFailure({ error })                  // Failure
```

### Auth Actions
```typescript
login({ email, password })                  // Login user
loginSuccess({ user, token })               // Success with user & token
loginFailure({ error })                     // Failure with error
register({ userData })                      // Register new user
registerSuccess({ user, token })            // Success
registerFailure({ error })                  // Failure
logout()                                    // Logout user
logoutSuccess()                             // Success
loadCurrentUser()                           // Load current user from token
loadCurrentUserSuccess({ user })            // Success with user
loadCurrentUserFailure({ error })           // Failure
```

## Selectors Available

### Product Selectors
```typescript
selectAllProducts           // Get all products
selectSelectedProduct       // Get selected product
selectProductsLoading       // Get loading state
selectProductsError         // Get error message
selectProductById(id)       // Get product by ID
```

### Cart Selectors
```typescript
selectCartItems             // Get all cart items
selectCartLoading           // Get loading state
selectCartError             // Get error message
selectCheckoutLoading       // Get checkout loading state
selectCartItemCount         // Get number of items in cart
selectCartTotal             // Get total price of cart
```

### Auth Selectors
```typescript
selectCurrentUser           // Get current user
selectAuthToken             // Get auth token
selectIsAuthenticated       // Check if user is authenticated
selectAuthLoading           // Get loading state
selectAuthError             // Get error message
selectUserRole              // Get current user role
```

## Effects Implementation

Effects handle side effects like:
- API calls to backend services
- Navigation after successful actions
- Showing notifications/alerts
- Error handling

### Example Flow:
1. Component dispatches `addToCart({ product })`
2. Effect intercepts action, calls CartService API
3. On success, dispatches `addToCartSuccess({ product })`
4. On failure, dispatches `addToCartFailure({ error })`
5. Reducer updates state based on success/failure
6. Components automatically re-render via observables

## Redux DevTools

NgRx is integrated with Redux DevTools for debugging:
- View all dispatched actions in real-time
- Inspect state changes
- Time-travel debugging
- Action replay

**Installation**: Install [Redux DevTools Extension](https://github.com/reduxjs/redux-devtools) for Chrome/Firefox

## Benefits of NgRx Implementation

1. **Centralized State** - Single source of truth for application state
2. **Predictable State Changes** - All state changes via dispatched actions
3. **Reactive Updates** - Components automatically update when state changes
4. **Debugging** - Redux DevTools for time-travel debugging
5. **Performance** - OnPush change detection strategy possible
6. **Testability** - Easy to unit test actions, reducers, effects
7. **Scalability** - Clear patterns for adding new features

## Testing NgRx

### Test Actions
```typescript
it('should create loadProducts action', () => {
  const action = loadProducts();
  expect(action.type).toBe('[Product] Load Products');
});
```

### Test Reducers
```typescript
it('should update loading state', () => {
  const action = loadProducts();
  const state = productReducer(initialState, action);
  expect(state.loading).toBe(true);
});
```

### Test Selectors
```typescript
it('should select all products', () => {
  const result = selectAllProducts.projector(state);
  expect(result).toEqual(products);
});
```

### Test Effects
```typescript
it('should load products successfully', (done) => {
  actions$ = of(loadProducts());
  effects.loadProducts$.subscribe(action => {
    expect(action.type).toBe('[Product] Load Products Success');
    done();
  });
});
```

## Migration Notes

### Before (Direct Service Calls)
```typescript
// Old way
this.productService.getProducts().subscribe(products => {
  this.products = products;
});
```

### After (NgRx)
```typescript
// New way
this.products$ = this.store.select(selectAllProducts);
this.store.dispatch(loadProducts());

// In template with async pipe
<div *ngFor="let product of (products$ | async)">
```

## Best Practices

1. **Use Async Pipe** - Automatically handles subscription/unsubscription
2. **Dispatch Actions Early** - Dispatch actions in ngOnInit or constructor
3. **Immutable Updates** - Never mutate state directly, always return new objects
4. **Normalize State** - Store data by ID for efficient lookups
5. **Keep Effects Simple** - One effect per action type when possible
6. **Use Selectors** - Create reusable selectors for computed state
7. **Handle Errors** - Always dispatch failure actions with error messages

## Troubleshooting

### Store not updating
- Check if action is dispatched: `console.log('Dispatching action:', action)`
- Verify effect is handling action and dispatching success/failure
- Check reducer is handling success action properly
- Ensure selector is selecting correct state slice

### Component not re-rendering
- Verify using async pipe in template
- Check if observable is subscribed (async pipe does this automatically)
- Ensure state reference is changed (not mutated)

### Effects not working
- Verify EffectsModule.forRoot() is called in AppModule
- Check effect has proper action type filter
- Ensure service methods return observables
- Verify catchError is returning proper failure action

## Next Steps

1. **Add More Features** - Implement NgRx for remaining modules (Store Owner, Admin, Courier)
2. **Entity Adapter** - Use @ngrx/entity for product and cart management
3. **Router Store** - Integrate @ngrx/router-store for routing state
4. **Persistence** - Add state persistence with local storage
5. **Offline Support** - Cache data for offline usage
6. **Optimistic Updates** - Update UI before API response
7. **Unit Tests** - Add comprehensive tests for actions, reducers, effects, selectors

## Resources

- [NgRx Documentation](https://ngrx.io/docs)
- [NgRx Best Practices](https://ngrx.io/guide/eslint-plugin/rules)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- [RxJS Documentation](https://rxjs.dev/)

---

**Implementation Date**: July 6, 2026
**NgRx Version**: 16.x
**Status**: ✅ Complete and Integrated
