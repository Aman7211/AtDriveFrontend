import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  api = "https://atdrivebackend.onrender.com/api/auth";

  private platformId = inject(PLATFORM_ID);

  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(data:any){
    return this.http.post(`${this.api}/register`, data);
  }

  login(data:any){
    return this.http.post(`${this.api}/login`, data);
  }

  // ✅ SAFE localStorage access
  hasToken(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('token');
    }
    return false;
  }

  setLoginState(value: boolean) {
    this.isLoggedInSubject.next(value);
  }

  logout(){
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
    this.setLoginState(false);
  }
}