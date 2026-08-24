import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Authentication } from '../services/authentication';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  formError = '';
  submitted = false;

  credentials = {
    email: '',
    password: ''
  };

  constructor(
    private router: Router,
    private authentication: Authentication
  ) {}

  onLoginSubmit(): void {
    this.formError = '';
    this.submitted = true;

    if (!this.credentials.email || !this.credentials.password) {
      this.formError = 'Email and password are required.';
      return;
    }

    const user: User = {
      name: '',
      email: this.credentials.email
    };

    this.authentication
      .login(user, this.credentials.password)
      .subscribe({
        next: () => this.router.navigate(['/']),
        error: (error) => {
          this.formError =
            error?.error?.message ||
            'Login failed. Check your email and password.';
        }
      });
  }
}
