import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../models/login.model';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient);
  private baseUrl = "https://localhost:7074/auth";
  login(model: LoginRequest) {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, model);
  }
}
