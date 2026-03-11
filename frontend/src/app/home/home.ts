import { Component, OnInit } from '@angular/core';
import { DestinationService } from '../services/destination.service';
import { Destination } from '../models/destination.model';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})

export class HomeComponent implements OnInit {

  destinations: Destination[] = [];

  constructor(private destinationService: DestinationService){}

  ngOnInit(){
    this.destinations = this.destinationService.getDestinations();
  }

}