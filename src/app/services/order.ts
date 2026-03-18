import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class Order {
  api = 'https://atdrivebackend.onrender.com/api/orders';
  platformId = inject(PLATFORM_ID);

  constructor(private http: HttpClient) {}

  getHeaders() {
    let token = '';

    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('token') || '';
    }

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  createOrder(data: any) {
    return this.http.post(this.api, data, this.getHeaders());
  }

  getOrder(id: string) {
    return this.http.get(`${this.api}/${id}`);
  }

  getAllOrders() {
  return this.http.get(this.api);
}

  updateOrder(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data, this.getHeaders());
  }

  deleteOrder(id: string) {
    return this.http.delete(`${this.api}/${id}`, this.getHeaders());
  }
}