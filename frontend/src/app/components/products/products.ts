import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  products: any[] = [];
  isLoading = true;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef, private cartService: CartService) {}

  ngOnInit() {
    this.fetchProducts();
  }

  fetchProducts() {
    this.http.get<any[]>('http://localhost:5000/api/products').subscribe({
      next: (data) => {
        this.products = data || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error fetching products:', err);
        this.products = [];
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(product.name + ' added to cart!');
  }
}
