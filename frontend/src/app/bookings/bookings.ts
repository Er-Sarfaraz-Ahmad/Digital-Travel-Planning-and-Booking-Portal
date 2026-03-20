import { Component, OnInit, OnDestroy } from '@angular/core';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [NgFor, NgIf, DatePipe, RouterModule],
  templateUrl: './bookings.html',
  styleUrls: ['./bookings.css']
})
export class BookingsComponent implements OnInit, OnDestroy {

  bookings: Booking[] = [];
  private sub!: Subscription;

  destinationImages: Record<string, string> = {
    Paris: 'assets/images/1.jpg',
    'New York': 'assets/images/2.jpg',
    Pattaya: 'assets/images/3.jpg',
    London: 'assets/images/4.jpg'
  };

  getImage(destination: string): string {
    return this.destinationImages[destination] || 'assets/images/1.jpg';
  }

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.sub = this.bookingService.bookings$.subscribe(b => {
      this.bookings = b;
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  deleteBooking(index: number): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.deleteBooking(index);
    }
  }
}