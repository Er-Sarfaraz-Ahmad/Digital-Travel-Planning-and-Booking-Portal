import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private loggedIn = false;
  private currentUser: string | null = null;

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin') {
      this.loggedIn = true;
      this.currentUser = username;
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn = false;
    this.currentUser = null;
  }

  isAuthenticated(): boolean {
    return this.loggedIn;
  }

  getUser(): string | null {
    return this.currentUser;
  }
}