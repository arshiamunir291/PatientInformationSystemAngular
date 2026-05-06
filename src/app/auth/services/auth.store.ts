import { computed, Injectable, signal } from "@angular/core";
import { LoginResponse } from "../models/login.model";

@Injectable({ providedIn: 'root' })
export class AuthStore {
    private tokenSignal = signal<string | null>(localStorage.getItem('token'));
    private userSignal = signal<string | null>(localStorage.getItem('user'));
    token = this.tokenSignal.asReadonly();
    user = this.userSignal.asReadonly();
    isLoggedIn = computed(() => !!this.tokenSignal());
    
    setSession(res: LoginResponse) {
        this.tokenSignal.set(res.token);
        this.userSignal.set(res.username);
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', res.username);
    }

    clearSession() {
        this.tokenSignal.set(null);
        this.userSignal.set(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}