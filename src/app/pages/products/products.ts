import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core'
import { Product } from '../../services/product'
import { RouterModule } from '@angular/router'
import { CommonModule } from '@angular/common'
import { ToastrService } from 'ngx-toastr'
import { ProductStateService } from '../../services/product.service'
import { Subscription } from 'rxjs'

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit, OnDestroy {

  products: any[] = []
  loading = true
  private sub!: Subscription

  constructor(
    private service: Product,
    private state: ProductStateService,
    private toast: ToastrService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {

    this.sub = this.state.products$.subscribe(products => {
      this.products = products
      this.loading = false
      this.cd.detectChanges()   
    })

    setTimeout(() => {        
      if (this.state.products.length === 0) {
        this.loadProducts()
      }
    })

  }

  ngOnDestroy() {
    this.sub?.unsubscribe()
  }

  loadProducts() {

    this.service.getProducts().subscribe({
      next: (data: any[]) => {
        this.state.setProducts(data)
      },
      error: () => {
        this.toast.error('Failed to load products')
      }
    })

  }

  deleteProduct(id: string) {

    const confirmDelete = confirm('Delete this product?')
    if (!confirmDelete) return

    this.service.deleteProduct(id).subscribe({
      next: () => {

        this.state.deleteProduct(id)

        this.toast.success('Product deleted successfully')

      },
      error: () => {
        this.toast.error('Delete failed')
      }
    })

  }

}