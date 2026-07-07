import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { ProductService } from '../../product/product.service';
import * as ProductActions from '../actions/product.actions';

@Injectable()
export class ProductEffects {
  
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      switchMap(() =>
        this.productService.getProducts().pipe(
          map(products => ProductActions.loadProductsSuccess({ products })),
          catchError(error => of(ProductActions.loadProductsFailure({ error: error.message })))
        )
      )
    )
  );

  // TODO: Implement getProduct(id) in ProductService to enable this effect
  // loadProduct$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(ProductActions.loadProduct),
  //     switchMap(({ id }) =>
  //       this.productService.getProduct(id).pipe(
  //         map(product => ProductActions.loadProductSuccess({ product })),
  //         catchError(error => of(ProductActions.loadProductFailure({ error: error.message })))
  //       )
  //     )
  //   )
  // );

  // TODO: Implement searchProducts(query) in ProductService to enable this effect
  // searchProducts$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(ProductActions.searchProducts),
  //     switchMap(({ query }) =>
  //       this.productService.searchProducts(query).pipe(
  //         map(products => ProductActions.searchProductsSuccess({ products })),
  //         catchError(() => of(ProductActions.loadProductsSuccess({ products: [] })))
  //       )
  //     )
  //   )
  // );

  constructor(
    private actions$: Actions,
    private productService: ProductService
  ) {}
}
