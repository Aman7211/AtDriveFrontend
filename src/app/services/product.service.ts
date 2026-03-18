import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductStateService {

  private productsSubject = new BehaviorSubject<any[]>([]);
  products$ = this.productsSubject.asObservable();

  get products() {
    return this.productsSubject.getValue();
  }

  setProducts(products: any[]) {
    this.productsSubject.next(products);
  }

  addProduct(product: any) {
    this.productsSubject.next([...this.products, product]);
  }

  updateProduct(updated: any) {
    const updatedList = this.products.map(p =>
      p._id === updated._id ? updated : p
    );
    this.productsSubject.next(updatedList);
  }

  deleteProduct(id: string) {
    const filtered = this.products.filter(p => p._id !== id);
    this.productsSubject.next(filtered);
  }
}