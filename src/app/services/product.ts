import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  api = "http://localhost:5000/api/products"

  constructor(private http:HttpClient){}

  getProducts():Observable<any>{
    return this.http.get(this.api, {
    headers: {
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    }
  });
  }

getProductById(id: string) {
  return this.http.get(`http://localhost:5000/api/products/${id}`, {
    headers: {
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache'
    }
  });
}

  createProduct(data:any):Observable<any>{
    return this.http.post(this.api,data)
  }

  updateProduct(id:string,data:any):Observable<any>{
    return this.http.put(`${this.api}/${id}`,data)
  }

  deleteProduct(id:string):Observable<any>{
    return this.http.delete(`${this.api}/${id}`)
  }

}