import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  public cartCount = signal<number>(0);

  constructor() {
    this.updateCartCount();
  }

  updateCartCount() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        const totalCount = cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0);
        this.cartCount.set(totalCount);
      } catch (e) {
        this.cartCount.set(0);
      }
    } else {
      this.cartCount.set(0);
    }
  }

  addToCart(product: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find((item: any) => item._id === product._id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    this.updateCartCount();
  }

  clearCart() {
    localStorage.removeItem('cart');
    this.updateCartCount();
  }
}

