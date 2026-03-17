import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login';
import { Auth } from '../services/auth';
import { RouterModule } from '@angular/router';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let mockAuth: any;
  let loginReturnValue: boolean;

  beforeEach(async () => {
    loginReturnValue = true;

    mockAuth = {
      login: (_u: string, _p: string) => loginReturnValue
    };

    await TestBed.configureTestingModule({
      imports: [LoginComponent, RouterModule.forRoot([])],
      providers: [
        { provide: Auth, useValue: mockAuth }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call auth.login with credentials', () => {
    let calledWith: any = null;
    mockAuth.login = (u: string, p: string) => {
      calledWith = { u, p };
      return true;
    };
    component.username = 'admin';
    component.password = 'admin';
    component.login();
    expect(calledWith.u).toBe('admin');
    expect(calledWith.p).toBe('admin');
  });

  it('should set errorMsg on failed login', () => {
    loginReturnValue = false;
    mockAuth.login = (_u: string, _p: string) => false;
    component.username = 'wrong';
    component.password = 'wrong';
    component.login();
    expect(component.errorMsg).toBeTruthy();
  });

  it('should have empty fields by default', () => {
    expect(component.username).toBe('');
    expect(component.password).toBe('');
    expect(component.errorMsg).toBe('');
  });
});