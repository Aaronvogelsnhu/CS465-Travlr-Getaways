import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-card',
  imports: [CurrencyPipe],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip: any;

  constructor(
    private router: Router,
    private authentication: Authentication
  ) {}

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  editTrip(): void {
    this.router.navigate(['/edit-trip', this.trip.code]);
  }
}
