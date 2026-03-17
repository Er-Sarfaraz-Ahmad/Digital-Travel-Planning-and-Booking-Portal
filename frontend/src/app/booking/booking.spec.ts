import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookingComponent } from './booking';
import { BookingService } from '../services/booking.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { of } from 'rxjs';
declare const jasmine: any;

describe('BookingComponent', () => {
  let component: BookingComponent;
  let fixture: ComponentFixture<BookingComponent>;
  let mockBookingService: any;

  beforeEach(async () => {
    mockBookingService = {
      addBooking: jasmine.createSpy('addBooking'),
      bookings$: of([])
    };

    await TestBed.configureTestingModule({
      imports: [BookingComponent, RouterModule.forRoot([])],
      providers: [
        { provide: BookingService, useValue: mockBookingService },
        { provide: ActivatedRoute, useValue: { queryParams: of({}) } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate price for Paris', () => {
    component.destination = 'Paris';
    component.days = 3;
    component.calculatePrice();
    expect(component.totalPrice).toBe(3600);
  });

  it('should calculate price for New York', () => {
    component.destination = 'New York';
    component.days = 2;
    component.calculatePrice();
    expect(component.totalPrice).toBe(3000);
  });

  it('should return 0 when no destination', () => {
    component.destination = '';
    component.days = 3;
    component.calculatePrice();
    expect(component.totalPrice).toBe(0);
  });

  it('should reset form after confirmBooking', () => {
    component.name = 'Sarfaraz';
    component.email = 'a@b.com';
    component.destination = 'Paris';
    component.date = '2026-04-01';
    component.days = 2;
    component.totalPrice = 2400;
    component.confirmBooking();
    expect(component.name).toBe('');
    expect(component.email).toBe('');
    expect(component.destination).toBe('');
    expect(component.days).toBe(1);
    expect(component.totalPrice).toBe(0);
    expect(component.bookingSuccess).toBe(true);
  });

  it('should call addBooking', () => {
    component.name = 'Sarfaraz';
    component.email = 'a@b.com';
    component.destination = 'London';
    component.date = '2026-05-01';
    component.days = 3;
    component.totalPrice = 3900;
    component.confirmBooking();
    expect(mockBookingService.addBooking).toHaveBeenCalled();
  });
});