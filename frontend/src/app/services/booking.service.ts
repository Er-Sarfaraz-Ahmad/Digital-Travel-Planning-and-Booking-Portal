import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private readonly STORAGE_KEY = 'travel_bookings';

  private bookingsSubject = new BehaviorSubject<Booking[]>(this.loadFromStorage());
  bookings$ = this.bookingsSubject.asObservable();

  private loadFromStorage(): Booking[] {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  }

  private saveToStorage(bookings: Booking[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(bookings));
  }

  addBooking(booking: Booking): void {
    const current = this.bookingsSubject.value;
    const updated = [...current, booking];
    this.bookingsSubject.next(updated);
    this.saveToStorage(updated);
  }

  getBookings(): Booking[] {
    return this.bookingsSubject.value;
  }

  deleteBooking(index: number): void {
    const updated = this.bookingsSubject.value.filter((_, i) => i !== index);
    this.bookingsSubject.next(updated);
    this.saveToStorage(updated);
  }
}