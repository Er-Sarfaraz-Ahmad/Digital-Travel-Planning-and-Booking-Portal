import { TestBed } from '@angular/core/testing';
import { DestinationService } from './destination.service';

describe('DestinationService', () => {
  let service: DestinationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DestinationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return all destinations', () => {
    expect(service.getDestinations().length).toBe(4);
  });

  it('should find destination by id', () => {
    const dest = service.getDestinationById(1);
    expect(dest?.name).toBe('Paris');
  });

  it('should return undefined for invalid id', () => {
    expect(service.getDestinationById(999)).toBeUndefined();
  });
});