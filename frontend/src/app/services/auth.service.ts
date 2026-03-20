import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: any[] = [];

  signUp(user: any) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const exists = users.find((u: any) => u.email === user.email);

    if (exists) {
      return { success: false, message: 'User already exists' };
    }

    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));

    return { success: true };
  }

  login(email: string, password: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(
      (u: any) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }

    return false;
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  isLoggedIn() {
    return !!localStorage.getItem('currentUser');
  }
}