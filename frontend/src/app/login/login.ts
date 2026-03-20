import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';   // ✅ IMPORTANT
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,                              // ✅ IMPORTANT
  imports: [FormsModule, CommonModule, RouterModule],                        // ✅ IMPORTANT
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';
  password = '';
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.errorMsg = '';

    const success = this.auth.login(this.email, this.password);

    if (success) {
      this.router.navigate(['/']);
    } else {
      this.errorMsg = 'Invalid email or password';
    }
  }
}