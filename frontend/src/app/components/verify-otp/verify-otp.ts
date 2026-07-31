import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.css'
})
export class VerifyOtp {
  verifyForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';
  email = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {
    // Get email passed from register page via state or localStorage
    this.email = localStorage.getItem('verifyEmail') || '';
    
    if (!this.email) {
      this.router.navigate(['/register']);
    }

    this.verifyForm = this.fb.group({
      otp: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(6)]]
    });
  }

  onSubmit() {
    if (this.verifyForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      
      this.http.post('http://localhost:5000/api/auth/verify-otp', {
        email: this.email,
        otp: this.verifyForm.value.otp
      }).subscribe({
        next: (res: any) => {
          this.successMessage = 'Account verified! Logging you in...';
          localStorage.removeItem('verifyEmail');
          this.authService.login(res);
          this.cdr.markForCheck();
          
          setTimeout(() => {
            this.router.navigate(['/products']);
          }, 1500);
        },
        error: (err) => {
          this.errorMessage = err.error?.message || 'Invalid OTP code. Please try again.';
          this.isLoading = false;
          this.cdr.markForCheck();
        }
      });
    }
  }
}
