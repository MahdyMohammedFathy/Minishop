import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit {
  checkoutForm: FormGroup;
  cartItems: any[] = [];
  totalPrice = 0;
  isProcessing = false;
  orderSuccess = false;
  isFreeOrder = false;

  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private cdr: ChangeDetectorRef,
    private cartService: CartService,
    private authService: AuthService,
    private orderService: OrderService
  ) {
    this.checkoutForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required],
      promoCode: ['']
    });
  }

  ngOnInit() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
      this.totalPrice = this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    }

    if (this.cartItems.length === 0) {
      this.router.navigate(['/products']);
    }

    // Auto-fill form if user is logged in
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.checkoutForm.patchValue({
          fullName: user.name,
          email: user.email
        });
      }
    });
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.isProcessing = true;
      
      const orderData = {
        products: this.cartItems.map(item => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          imageUrl: item.imageUrl
        })),
        shippingAddress: {
          address: this.checkoutForm.value.address,
          city: this.checkoutForm.value.city,
          zip: this.checkoutForm.value.zip
        },
        promoCode: this.checkoutForm.value.promoCode
      };

      this.orderService.placeOrder(orderData).subscribe({
        next: (order) => {
          this.isProcessing = false;
          this.orderSuccess = true;
          this.isFreeOrder = order.status === 'approved';
          this.cartService.clearCart();
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.isProcessing = false;
          alert('Error placing order: ' + (err.error?.message || err.message));
          this.cdr.markForCheck();
        }
      });
    }
  }
}

