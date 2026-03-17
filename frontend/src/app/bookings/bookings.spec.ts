import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingsComponent } from './bookings';
import { BookingService } from '../services/booking.service';
import { RouterModule } from '@angular/router';
import { of } from 'rxjs';
declare const jasmine: any;

const mockBookings = [
  {
    id: '1',
    name: 'Sarfaraz',
    email: 'a@b.com',
    destination: 'Paris',
    date: '2026-04-01',
    days: 2,
    totalPrice: 2400
  }
];

describe('BookingsComponent', () => {
  let component: BookingsComponent;
  let fixture: ComponentFixture<BookingsComponent>;
  let mockService: any;

  beforeEach(async () => {
    mockService = {
      bookings$: of(mockBookings),
      deleteBooking: jasmine.createSpy('deleteBooking')
    };

    await TestBed.configureTestingModule({
      imports: [BookingsComponent, RouterModule.forRoot([])],
      providers: [
        { provide: BookingService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load bookings on init', () => {
    expect(component.bookings.length).toBe(1);
  });

  it('should show empty state when no bookings', () => {
    component.bookings = [];
    fixture.detectChanges();
    const el = fixture.nativeElement.querySelector('.empty-state');
    expect(el).toBeTruthy();
  });

  it('should call deleteBooking when confirmed', () => {
    component.bookings = [...mockBookings];
    (window as any).confirm = () => true;
    component.deleteBooking(0);
    expect(mockService.deleteBooking).toHaveBeenCalledWith(0);
  });
});