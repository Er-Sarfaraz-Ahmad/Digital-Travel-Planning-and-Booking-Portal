import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';   


@Component({
  selector: 'app-destinations',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './destinations.html',
  styleUrls: ['./destinations.css'],
})
export class DestinationsComponent {
  destinations = [
    { name: 'Goa', type: 'Beach', img: 'assets/images/1.jpg' },
    { name: 'Taj Mahal', type: 'City', img: 'assets/images/2.jpg' },
    { name: 'Vrindavan', type: 'Temple', img: 'assets/images/3.jpg' },
  ];

  searchText = '';
  selectedType = 'All';

  get filteredDestinations() {
    return this.destinations.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesType = this.selectedType === 'All' || d.type === this.selectedType;
      return matchesSearch && matchesType;
    });
  }
}