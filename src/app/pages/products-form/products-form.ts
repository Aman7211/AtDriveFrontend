import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core'
import { Product } from '../../services/product'
import { ActivatedRoute, Router, RouterModule } from '@angular/router'
import { FormsModule, NgForm } from '@angular/forms'
import { CommonModule } from '@angular/common'
import { ToastrService } from 'ngx-toastr'
import { ProductStateService } from '../../services/product.service'


@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './products-form.html',
  styleUrl: './products-form.css',
})
export class ProductForm implements OnInit {

  id: string = ''
  loading: boolean = false
  formSubmitted: boolean = false

  product: any = null;
  constructor(
    private service: Product,
    private state: ProductStateService,
    private route: ActivatedRoute,
    private router: Router,
    private toast: ToastrService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) { }

  private navProduct: any = null; 

ngOnInit() {
  const nav = this.router.getCurrentNavigation();
  this.navProduct = nav?.extras?.state?.['product'] ?? null;

  this.route.paramMap.subscribe(params => {
    const newId = params.get('id') || '';
    this.product = null;
    this.id = newId;

    if (this.id) {
      this.loadProduct();
    } else {
      this.product = { name: '', price: null, description: '' };
    }
  });
}

loadProduct() {
  if (this.navProduct && this.navProduct._id == this.id) {
    this.product = { ...this.navProduct };
    return;
  }

  const cached = this.state.products.find((p: any) => p._id == this.id);
  if (cached) {
    this.product = { ...cached };
    return;
  }

  this.service.getProductById(this.id).subscribe((data: any) => {
    this.product = data;
  });
}

  submit(form: NgForm) {

    this.formSubmitted = true

    if (form.invalid) {
      this.toast.warning('Please fix the errors before saving')
      return
    }

    this.loading = true

    if (this.id) {

      this.service.updateProduct(this.id, this.product).subscribe({
        next: (updated: any) => {
          this.loading = false
          this.state.updateProduct(updated)
          this.toast.success('Product updated successfully')
          this.router.navigate(['/products'])
        },
        error: () => {
          this.loading = false
          this.toast.error('Update failed')
        }
      })

    }
    else {
      this.service.createProduct(this.product).subscribe({
        next: (created: any) => {
          this.loading = false

          this.state.addProduct(created)
          this.toast.success('Product added successfully')
          this.router.navigate(['/products'])
        },

        error: () => {
          this.loading = false
          this.toast.error('Failed to add product')
        }
      })
    }
  }
}