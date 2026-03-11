import { Injectable } from '@angular/core';
import { Destination } from '../models/destination.model';

@Injectable({
  providedIn: 'root'
})

export class DestinationService {

  destinations: Destination[] = [

    {
      id: 1,
      name: "Paris",
      country: "France",
      price: 1200,
      image: "assets/images/1.jpg",
      description: "Experience the romantic city of Paris."
    },

    {
      id: 2,
      name: "New York",
      country: "USA",
      price: 1500,
      image: "assets/images/2.jpg",
      description: "Visit the city that never sleeps."
    },

    {
      id: 3,
      name: "Pattaya",
      country: "Thailand",
      price: 900,
      image: "assets/images/3.jpg",
      description: "Enjoy beaches and nightlife."
    }

  ];

  getDestinations() {
    return this.destinations;
  }

}