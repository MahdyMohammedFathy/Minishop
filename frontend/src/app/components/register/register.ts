import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      
      this.http.post('http://localhost:5000/api/auth/register', this.registerForm.value)
        .subscribe({
          next: (res: any) => {
            this.successMessage = 'Registration successful! Check your email for the OTP...';
            this.cdr.markForCheck();
            
            // Store email for verification page
            localStorage.setItem('verifyEmail', this.registerForm.value.email);
            
            setTimeout(() => {
              this.router.navigate(['/verify-otp']);
            }, 2000);
          },
          error: (err) => {
            this.errorMessage = err.error?.message || 'Registration failed. Please try again.';
            this.isLoading = false;
            this.cdr.markForCheck();
          }
        });
    }
  }
}

