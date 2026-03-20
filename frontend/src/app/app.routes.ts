import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { BookingComponent } from './booking/booking';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { DestinationsComponent } from './destination/destinations';
import { DestinationDetailsComponent } from './destination-details/destination-details';
import { BookingsComponent } from './bookings/bookings';
import { AboutComponent } from './about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'destination/:id', component: DestinationDetailsComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'destinations', component: DestinationsComponent },
  { path: 'about', component: AboutComponent },
  { path: 'bookings', component: BookingsComponent },
  { path: '**', redirectTo: '' }
];