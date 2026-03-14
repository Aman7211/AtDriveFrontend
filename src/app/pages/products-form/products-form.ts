import { Component,OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { ActivatedRoute,Router } from '@angular/router'
import { Product } from '../../services/product'
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-products-form',
  imports: [FormsModule,CommonModule],
  templateUrl: './products-form.html',
  styleUrl: './products-form.css',
})
export class ProductsForm implements OnInit{

 product:any={
  name:'',
  price:'',
  description:''
 }

 id:any

 constructor(
  private service:Product,
  private route:ActivatedRoute,
  private router:Router
 ){}

 ngOnInit(){

  this.id=this.route.snapshot.paramMap.get('id')

 }

 submit(){

  if(this.id){

   this.service.updateProduct(this.id,this.product)
   .subscribe(()=>{
    this.router.navigate(['/products'])
   })

  }else{

   this.service.createProduct(this.product)
   .subscribe(()=>{
    this.router.navigate(['/products'])
   })

  }

 }

}