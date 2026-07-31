import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { OrderService } from '../../services/order.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit {
  currentTab: 'products' | 'users' | 'orders' = 'products';
  
  users: any[] = [];
  products: any[] = [];
  orders: any[] = [];
  
  isLoading = false;
  
  showProductModal = false;
  isEditingProduct = false;
  productForm: FormGroup;
  currentProductId: string | null = null;

  constructor(
    private adminService: AdminService,
    private orderService: OrderService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      imageUrl: ['', Validators.required],
      category: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    this.fetchProducts();
  }

  switchTab(tab: 'products' | 'users' | 'orders') {
    this.currentTab = tab;
    if (tab === 'products') {
      this.fetchProducts();
    } else if (tab === 'users') {
      this.fetchUsers();
    } else if (tab === 'orders') {
      this.fetchOrders();
    }
  }

  fetchProducts() {
    this.isLoading = true;
    this.http.get<any[]>('http://localhost:5000/api/products').subscribe({
      next: (data) => {
        this.products = data || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  fetchUsers() {
    this.isLoading = true;
    this.adminService.getUsers().subscribe({
      next: (data) => {
        this.users = data || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  fetchOrders() {
    this.isLoading = true;
    this.orderService.getAdminOrders().subscribe({
      next: (data) => {
        this.orders = data || [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  updateOrderStatus(orderId: string, status: string) {
    this.orderService.updateOrderStatus(orderId, status).subscribe({
      next: () => {
        this.fetchOrders();
      },
      error: (err) => alert('Error updating order status')
    });
  }

  deleteUser(userId: string) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.adminService.deleteUser(userId).subscribe({
        next: () => {
          this.fetchUsers();
          alert('User deleted successfully');
        },
        error: (err) => {
          alert(err.error.message || 'Error deleting user');
        }
      });
    }
  }

  openAddProductModal() {
    this.isEditingProduct = false;
    this.currentProductId = null;
    this.productForm.reset({ price: 0, stock: 0 });
    this.showProductModal = true;
  }

  openEditProductModal(product: any) {
    this.isEditingProduct = true;
    this.currentProductId = product._id;
    this.productForm.patchValue({
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      stock: product.stock
    });
    this.showProductModal = true;
  }

  closeProductModal() {
    this.showProductModal = false;
  }

  saveProduct() {
    if (this.productForm.invalid) return;

    if (this.isEditingProduct && this.currentProductId) {
      this.adminService.updateProduct(this.currentProductId, this.productForm.value).subscribe({
        next: () => {
          this.closeProductModal();
          this.fetchProducts();
          alert('Product updated successfully');
        },
        error: (err) => alert('Error updating product')
      });
    } else {
      this.adminService.createProduct(this.productForm.value).subscribe({
        next: () => {
          this.closeProductModal();
          this.fetchProducts();
          alert('Product created successfully');
        },
        error: (err) => alert('Error creating product')
      });
    }
  }

  deleteProduct(productId: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.adminService.deleteProduct(productId).subscribe({
        next: () => {
          this.fetchProducts();
          alert('Product deleted successfully');
        },
        error: (err) => alert('Error deleting product')
      });
    }
  }
}
