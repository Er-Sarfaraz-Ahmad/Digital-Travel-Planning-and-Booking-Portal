import { Component, OnInit, OnDestroy } from '@angular/core';
import { DestinationService } from '../services/destination.service';
import { Destination } from '../models/destination.model';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  destinations: Destination[] = [];
  searchText = '';

  // ✅ SLIDES (IMPORTANT)
  slides = [
    {
      image: 'assets/images/1.jpg',
      title: 'Explore Beautiful Destinations',
      button: 'Explore Now'
    },
    {
      image: 'assets/images/2.jpg',
      title: 'Your Dream Vacation Awaits',
      button: 'View Packages'
    },
    {
      image: 'assets/images/3.jpg',
      title: 'Plan Your Next Adventure',
      button: 'Start Planning'
    }
  ];

  currentIndex = 0;
  intervalId: any;

  constructor(
  private destinationService: DestinationService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
  this.destinations = this.destinationService.getDestinations();

  this.startAutoSlide(); // 🔥 MUST BE HERE
}

  startAutoSlide() {
  this.intervalId = setInterval(() => {
    this.currentIndex =
      (this.currentIndex + 1) % this.slides.length;

    this.cdr.detectChanges(); // 🔥 THIS FIXES IT
  }, 3000);
}

  nextSlide() {
    this.currentIndex =
      (this.currentIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentIndex = index;
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  get filteredDestinations(): Destination[] {
    if (!this.searchText) return this.destinations;

    return this.destinations.filter(d =>
      d.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}