import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'

@Injectable({
  providedIn: 'root',
})
export class Product {

  api="http://localhost:5000/api/products"

  constructor(private http:HttpClient){}

  // getHeaders(){
  //   const token=localStorage.getItem("token")

  //   return {
  //     headers:new HttpHeaders({
  //       Authorization:`Bearer ${token}`
  //     })
  //   }
  // }

  getProducts(){
    return this.http.get(this.api)
  }

  createProduct(data:any){
    return this.http.post(this.api,data)
  }

  updateProduct(id:string,data:any){
    return this.http.put(`${this.api}/${id}`,data)
  }

  deleteProduct(id:string){
    return this.http.delete(`${this.api}/${id}`)
    // return this.http.delete(`${this.api}/${id}`,this.getHeaders())
  }

}