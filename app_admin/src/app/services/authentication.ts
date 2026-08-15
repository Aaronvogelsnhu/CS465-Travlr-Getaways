import { Inject, Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { BROWSER_STORAGE } from '../storage';
import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';
import { TripData } from './trip-data';

@Injectable({ providedIn: 'root' })
export class Authentication {
  private readonly tokenKey = 'travlr-token';
  private readonly loggedInState = signal(false);

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripData: TripData
  ) {
    this.loggedInState.set(this.tokenIsValid());
  }

  getToken(): string {
    return this.storage.getItem(this.tokenKey) || '';
  }

  saveToken(token: string): void {
    this.storage.setItem(this.tokenKey, token);
    this.loggedInState.set(this.tokenIsValid());
  }

  logout(): void {
    this.storage.removeItem(this.tokenKey);
    this.loggedInState.set(false);
  }

  isLoggedIn(): boolean {
    if (!this.loggedInState()) {
      return false;
    }

    if (!this.tokenIsValid()) {
      this.logout();
      return false;
    }

    return true;
  }

  private tokenIsValid(): boolean {
    const token = this.getToken();

    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }

  getCurrentUser(): User | null {
    if (!this.isLoggedIn()) {
      return null;
    }

    const payload = JSON.parse(atob(this.getToken().split('.')[1]));
    return {
      email: payload.email,
      name: payload.name
    };
  }

  login(user: User, password: string): Observable<AuthResponse> {
    return this.tripData.login(user, password).pipe(
      tap((response) => this.saveToken(response.token))
    );
  }

  register(user: User, password: string): Observable<AuthResponse> {
    return this.tripData.register(user, password).pipe(
      tap((response) => this.saveToken(response.token))
    );
  }
}
