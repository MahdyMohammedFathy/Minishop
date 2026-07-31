import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { Cart } from './components/cart/cart';
import { Checkout } from './components/checkout/checkout';
import { VerifyOtp } from './components/verify-otp/verify-otp';
import { Profile } from './components/profile/profile';
import { Admin } from './components/admin/admin';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'products', component: Products },
  { path: 'register', component: Register },
  { path: 'login', component: Login },
  { path: 'verify-otp', component: VerifyOtp },
  { path: 'profile', component: Profile },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout },
  { path: 'admin', component: Admin, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' }
];
