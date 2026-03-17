import { Component, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { DestinationService } from '../services/destination.service';
import { Destination } from '../models/destination.model';

@Component({
  selector: 'app-destination-details',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './destination-details.html',
  styleUrls: ['./destination-details.css']
})
export class DestinationDetailsComponent implements OnInit {

  destination: Destination | undefined;

  constructor(
    private route: ActivatedRoute,
    private destService: DestinationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.destination = this.destService.getDestinationById(id);
  }
}