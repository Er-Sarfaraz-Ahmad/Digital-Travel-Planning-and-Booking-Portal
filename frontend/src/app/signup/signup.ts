import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMsg = '';
  successMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSignup() {
    this.errorMsg = '';
    this.successMsg = '';

    if (this.password !== this.confirmPassword) {
      this.errorMsg = 'Passwords do not match';
      return;
    }

    if (this.password.length < 4) {
      this.errorMsg = 'Password must be at least 4 characters';
      return;
    }

    const result = this.auth.signUp({
      name: this.name,
      email: this.email,
      password: this.password
    });

    if (result.success) {
      this.successMsg = 'Account created successfully! You can now login.';
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    } else {
      this.errorMsg = result.message || 'An error occurred';
    }
  }
}