import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { BookingComponent } from './booking/booking';
import { LoginComponent } from './login/login';
import { DestinationsComponent } from './destination/destinations';
import { DestinationDetailsComponent } from './destination-details/destination-details';
import { BookingsComponent } from './bookings/bookings';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'destination/:id', component: DestinationDetailsComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'destinations', component: DestinationsComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: '**', redirectTo: '' }
];