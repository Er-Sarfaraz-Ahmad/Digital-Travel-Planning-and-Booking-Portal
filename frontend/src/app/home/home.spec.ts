import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home';
import { DestinationService } from '../services/destination.service';
import { RouterModule } from '@angular/router';

const mockDestinations = [
  { id: 1, name: 'Paris', type: 'City', country: 'France',
    img: 'test.jpg', price: 1200, description: 'Test', rating: 4.5 },
  { id: 2, name: 'London', type: 'City', country: 'UK',
    img: 'test2.jpg', price: 1300, description: 'Test', rating: 4.6 }
];

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent, RouterModule.forRoot([])],
      providers: [
        { provide: DestinationService,
          useValue: { getDestinations: () => mockDestinations } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load destinations on init', () => {
    expect(component.destinations.length).toBe(2);
  });

  it('should filter by search text', () => {
    component.searchText = 'paris';
    expect(component.filteredDestinations.length).toBe(1);
    expect(component.filteredDestinations[0].name).toBe('Paris');
  });

  it('should return all when search is empty', () => {
    component.searchText = '';
    expect(component.filteredDestinations.length).toBe(2);
  });
});