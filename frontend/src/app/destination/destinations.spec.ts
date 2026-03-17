import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DestinationsComponent } from './destinations';
import { DestinationService } from '../services/destination.service';
import { RouterModule } from '@angular/router';

const mockDestinations = [
  { id: 1, name: 'Paris', type: 'City', country: 'France',
    img: '1.jpg', price: 1200, description: 'Test', rating: 4.5 },
  { id: 3, name: 'Pattaya', type: 'Beach', country: 'Thailand',
    img: '3.jpg', price: 900, description: 'Test', rating: 4.2 }
];

describe('DestinationsComponent', () => {
  let component: DestinationsComponent;
  let fixture: ComponentFixture<DestinationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestinationsComponent, RouterModule.forRoot([])],
      providers: [
        { provide: DestinationService,
          useValue: { getDestinations: () => mockDestinations } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DestinationsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter by search text', () => {
    component.searchText = 'paris';
    expect(component.filteredDestinations.length).toBe(1);
  });

  it('should filter by type', () => {
    component.selectedType = 'Beach';
    expect(component.filteredDestinations.length).toBe(1);
    expect(component.filteredDestinations[0].name).toBe('Pattaya');
  });

  it('should return all when type is All', () => {
    component.selectedType = 'All';
    expect(component.filteredDestinations.length).toBe(2);
  });
});