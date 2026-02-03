import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly ADMIN_USERNAME = 'ultrabyteadmin';
    private readonly ADMIN_PASSWORD = 'ultrabyte123';
    private readonly AUTH_KEY = 'ultrabyte_admin_auth';

    isAuthenticated = signal(this.checkAuth());

    constructor(private router: Router) {}

    private checkAuth(): boolean {
        if (typeof window === 'undefined') return false;
        return localStorage.getItem(this.AUTH_KEY) === 'true';
    }

    login(username: string, password: string): boolean {
        if (username === this.ADMIN_USERNAME && password === this.ADMIN_PASSWORD) {
            localStorage.setItem(this.AUTH_KEY, 'true');
            this.isAuthenticated.set(true);
            return true;
        }
        return false;
    }

    logout() {
        localStorage.removeItem(this.AUTH_KEY);
        this.isAuthenticated.set(false);
        this.router.navigate(['/admin/login']);
    }
}
