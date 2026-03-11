import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})

export class BookingComponent {

  name = '';
  email = '';
  destination = '';
  date = '';

  bookingSuccess = false;

  constructor(private bookingService: BookingService){}

  confirmBooking(){

    const bookingData: Booking = {
      name: this.name,
      email: this.email,
      destination: this.destination,
      date: this.date
    };

    this.bookingService.saveBooking(bookingData);

    this.bookingSuccess = true;

  }

  closePopup(){
    this.bookingSuccess = false;
  }

}