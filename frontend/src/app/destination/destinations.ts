import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { Destination } from '../models/destination.model';

@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule, RouterModule],
  templateUrl: './destinations.html',
  styleUrls: ['./destinations.css']
})
export class DestinationsComponent implements OnInit {

  destinations: Destination[] = [];
  searchText = '';
  selectedType = 'All';

  constructor(private destService: DestinationService) {}

  ngOnInit(): void {
    this.destinations = this.destService.getDestinations();
  }

  get filteredDestinations(): Destination[] {
    return this.destinations.filter(d => {
      const matchesSearch = d.name.toLowerCase()
        .includes(this.searchText.toLowerCase());
      const matchesType = this.selectedType === 'All'
        || d.type === this.selectedType;
      return matchesSearch && matchesType;
    });
  }
}