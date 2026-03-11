import { Injectable } from '@angular/core';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  saveBooking(data: Booking){

    let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

    bookings.push(data);

    localStorage.setItem("bookings", JSON.stringify(bookings));

  }

  getBookings(){
    return JSON.parse(localStorage.getItem("bookings") || "[]");
  }

}