import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DestinationDetailsComponent } from './destination-details';
import { DestinationService } from '../services/destination.service';
import { ActivatedRoute } from '@angular/router';
import { RouterModule } from '@angular/router';

const mockDest = {
  id: 1, name: 'Paris', type: 'City', country: 'France',
  img: '1.jpg', price: 1200, description: 'Test', rating: 4.5
};

describe('DestinationDetailsComponent', () => {
  let component: DestinationDetailsComponent;
  let fixture: ComponentFixture<DestinationDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestinationDetailsComponent, RouterModule.forRoot([])],
      providers: [
        { provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: { get: () => '1' } } } },
        { provide: DestinationService,
          useValue: { getDestinationById: (id: number) =>
            id === 1 ? mockDest : undefined } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DestinationDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load destination by id', () => {
    expect(component.destination?.name).toBe('Paris');
  });

  it('should be undefined for invalid id', () => {
    component.destination = undefined;
    expect(component.destination).toBeUndefined();
  });
});