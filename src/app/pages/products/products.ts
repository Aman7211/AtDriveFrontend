import { Component,OnInit } from '@angular/core'
import { Product } from '../../services/product'
import { Router, RouterModule } from '@angular/router'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{

  products:any[]=[]

  constructor(
    private service:Product,
    private router:Router
  ){}

  ngOnInit(){
    this.loadProducts()
  }

  loadProducts(){
    this.service.getProducts()
    .subscribe((data:any)=>{
      this.products=data
    })
  }

  deleteProduct(id:string){

    this.service.deleteProduct(id)
    .subscribe(()=>{
      this.loadProducts()
    })

  }

}