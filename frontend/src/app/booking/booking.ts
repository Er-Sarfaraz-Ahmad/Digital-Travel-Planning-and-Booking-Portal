import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit, OnDestroy {

  name = '';
  email = '';
  destination = '';
  date = '';
  days = 1;
  totalPrice = 0;
  bookingSuccess = false;
  today = new Date().toISOString().split('T')[0];

  private destroy$ = new Subject<void>();

  private readonly prices: Record<string, number> = {
    'Paris': 1200,
    'New York': 1500,
    'Pattaya': 900,
    'London': 1300
  };

  constructor(
    private bookingService: BookingService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        if (params['destination']) {
          this.destination = params['destination'];
          this.calculatePrice();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  calculatePrice(): void {
    if (this.destination && this.days > 0) {
      this.totalPrice = (this.prices[this.destination] || 0) * this.days;
    } else {
      this.totalPrice = 0;
    }
  }

  confirmBooking(): void {
    const booking: Booking = {
      id: Date.now().toString(),
      name: this.name,
      email: this.email,
      destination: this.destination,
      date: this.date,
      days: this.days,
      totalPrice: this.totalPrice
    };

    this.bookingService.addBooking(booking);
    this.bookingSuccess = true;

    this.name = '';
    this.email = '';
    this.destination = '';
    this.date = '';
    this.days = 1;
    this.totalPrice = 0;
  }

  closePopup(): void {
    this.bookingSuccess = false;
    this.router.navigate(['/bookings']);
  }
}