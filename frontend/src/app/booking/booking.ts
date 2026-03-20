import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { BookingService } from '../services/booking.service';
import { Booking } from '../models/booking.model';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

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
  currentBooking: Booking | null = null;

  destinationImages: Record<string, string> = {
    Paris: 'assets/images/1.jpg',
    'New York': 'assets/images/2.jpg',
    Pattaya: 'assets/images/3.jpg',
    London: 'assets/images/4.jpg'
  };

  get destinationImage(): string {
    return this.destinationImages[this.destination] || 'assets/images/1.jpg';
  }

  getDestinationImage(destination: string): string {
    return this.destinationImages[destination] || 'assets/images/1.jpg';
  }

  private destroy$ = new Subject<void>();

  readonly prices: Record<string, number> = {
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
    this.currentBooking = booking;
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

  private loadImageAsDataUrl(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas 2D context not available'));
          return;
        }
        ctx.drawImage(img, 0, 0);
        try {
          const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
          resolve(dataUrl);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = (err) => reject(err);
      img.src = url;
    });
  }

  async downloadPDF(): Promise<void> {
    if (!this.currentBooking) return;

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 40;
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFillColor(45, 58, 78);
    doc.rect(0, 0, pageWidth, 80, 'F');

    doc.setFontSize(20);
    doc.setTextColor(255, 255, 255);
    doc.text('Travel Booking Confirmation', margin, 50);

    let y = 100;

    // Add destination image (if it can be loaded)
    try {
      const imageUrl = this.getDestinationImage(this.currentBooking.destination);
      const imgData = await this.loadImageAsDataUrl(imageUrl);
      const imgWidth = pageWidth - margin * 2;
      const imgHeight = imgWidth * 0.5;

      doc.addImage(imgData, 'JPEG', margin, y, imgWidth, imgHeight);
      y += imgHeight + 20;
    } catch {
      // ignore if image fails to load
    }

    // Body
    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);

    const addLine = (label: string, value: string) => {
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, margin, y);
      doc.setFont('helvetica', 'normal');
      doc.text(`${value}`, margin + 130, y);
      y += 18;
    };

    addLine('Booking ID', this.currentBooking.id);
    addLine('Name', this.currentBooking.name);
    addLine('Email', this.currentBooking.email);
    addLine('Destination', this.currentBooking.destination);
    addLine('Travel Date', this.currentBooking.date);
    addLine('Duration', `${this.currentBooking.days} days`);
    addLine('Total Price', `$${this.currentBooking.totalPrice}`);

    y += 20;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('Thank you for choosing our travel service!', margin, y);
    y += 14;
    doc.text('Safe travels! ✈️', margin, y);

    doc.save(`booking-${this.currentBooking.id}.pdf`);
  }
}
