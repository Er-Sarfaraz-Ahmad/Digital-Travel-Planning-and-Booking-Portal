import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { BookingComponent } from './booking/booking';
import { LoginComponent } from './login/login';
import { DestinationsComponent } from './destinations/destinations';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'destinations', component: DestinationsComponent }
];

