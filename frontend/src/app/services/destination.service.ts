import { Injectable } from '@angular/core';
import { Destination } from '../models/destination.model';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {

  private destinations: Destination[] = [
    {
      id: 1,
      name: 'Paris',
      type: 'City',
      country: 'France',
      img: 'assets/images/1.jpg',
      price: 1200,
      description: 'The city of lights and romance. Explore the Eiffel Tower, Louvre Museum, and world-class cuisine.',
      rating: 4.5
    },
    {
      id: 2,
      name: 'New York',
      type: 'City',
      country: 'USA',
      img: 'assets/images/2.jpg',
      price: 1500,
      description: 'The city that never sleeps. Times Square, Central Park, and the Statue of Liberty await.',
      rating: 4.7
    },
    {
      id: 3,
      name: 'Pattaya',
      type: 'Beach',
      country: 'Thailand',
      img: 'assets/images/3.jpg',
      price: 900,
      description: 'Beautiful beaches and vibrant nightlife. A tropical paradise with crystal-clear waters.',
      rating: 4.2
    },
    {
      id: 4,
      name: 'London',
      type: 'City',
      country: 'UK',
      img: 'assets/images/4.jpg',
      price: 1300,
      description: 'Historic landmarks and modern culture. Big Ben, Buckingham Palace, and iconic museums.',
      rating: 4.6
    }
  ];

  getDestinations(): Destination[] {
    return this.destinations;
  }

  getDestinationById(id: number): Destination | undefined {
    return this.destinations.find(d => d.id === id);
  }
}