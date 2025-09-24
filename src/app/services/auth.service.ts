import { Injectable } from '@angular/core';

interface User {
  username: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storageKey = 'users';
  private currentUserKey = 'currentUser';

  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  private getUsers(): User[] {
    if (!this.isBrowser()) return [];
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  private saveUsers(users: User[]) {
    if (!this.isBrowser()) return;
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  register(username: string, password: string): boolean {
    const users = this.getUsers();
    if (users.find(u => u.username === username)) return false;
    users.push({ username, password });
    this.saveUsers(users);
    return true;
  }

  login(username: string, password: string): boolean {
    const users = this.getUsers();
    const user = users.find(u => u.username === username && u.password === password);
    if (user && this.isBrowser()) {
      localStorage.setItem(this.currentUserKey, JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    if (!this.isBrowser()) return;
    localStorage.removeItem(this.currentUserKey);
  }

  isLoggedIn(): boolean {
    if (!this.isBrowser()) return false;
    return !!localStorage.getItem(this.currentUserKey);
  }

  getCurrentUser(): User | null {
    if (!this.isBrowser()) return null;
    return JSON.parse(localStorage.getItem(this.currentUserKey) || 'null');
  }
}
