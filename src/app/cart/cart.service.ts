import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiCartUrl = environment.apiUrl + "/cart"
  private apiCheckoutUrl = environment.apiUrl + "/checkout"

  constructor(private http: HttpClient) { }

  addToCart(product: Product): Observable<Product>{
    console.log('Adding to cart:', product);
    return this.http.post<Product>(this.apiCartUrl, product);
  }

  getCartItems(): Observable<Product[]>{
    console.log('Fetching cart items from:', this.apiCartUrl);
    return this.http.get<Product[]>(this.apiCartUrl);
  }

  removeFromCart(itemId: string): Observable<any>{
    return this.http.delete(`${this.apiCartUrl}/${itemId}`)
  }

  clearCart(): Observable<void>{
    return this.http.delete<void>(this.apiCartUrl)
  }

  checkout(checkoutData: any): Observable<any>{
    return this.http.post<any>(this.apiCheckoutUrl, checkoutData)
  }
}