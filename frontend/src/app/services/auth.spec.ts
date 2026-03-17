import { TestBed } from '@angular/core/testing';
import { Auth } from './auth';
declare const jasmine: any;

describe('Auth', () => {
  let service: Auth;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login with correct credentials', () => {
    expect(service.login('admin', 'admin')).toBe(true);
  });

  it('should reject wrong credentials', () => {
    expect(service.login('wrong', 'creds')).toBe(false);
  });

  it('should not be authenticated initially', () => {
    expect(service.isAuthenticated()).toBe(false);
  });

  it('should be authenticated after login', () => {
    service.login('admin', 'admin');
    expect(service.isAuthenticated()).toBe(true);
  });

  it('should logout correctly', () => {
    service.login('admin', 'admin');
    service.logout();
    expect(service.isAuthenticated()).toBe(false);
  });
});