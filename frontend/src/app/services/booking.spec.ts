import { TestBed } from '@angular/core/testing';
import { BookingService } from './booking.service';
import { Booking } from '../models/booking.model';

describe('BookingService', () => {
  let service: BookingService;

  const mockBooking: Booking = {
    id: '1',
    name: 'Sarfaraz',
    email: 'sarfaraz@test.com',
    destination: 'Paris',
    date: '2026-04-01',
    days: 3,
    totalPrice: 3600
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a booking', () => {
    service.addBooking(mockBooking);
    expect(service.getBookings().length).toBe(1);
    expect(service.getBookings()[0].name).toBe('Sarfaraz');
  });

  it('should delete a booking by index', () => {
    service.addBooking(mockBooking);
    service.deleteBooking(0);
    expect(service.getBookings().length).toBe(0);
  });

  it('should persist to localStorage', () => {
    service.addBooking(mockBooking);
    const stored = JSON.parse(localStorage.getItem('travel_bookings') || '[]');
    expect(stored.length).toBe(1);
  });
});