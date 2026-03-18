import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Order } from '../../services/order';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {

  orders: any[] = [];
  order: any = {
    userId: '',
    productIds: '',
    totalAmount: ''
  };

  selectedId: string | null = null;

  constructor(private orderService: Order, private cdr: ChangeDetectorRef) {} 

  ngOnInit() {
    this.fetchOrders();
  }

  fetchOrders() {
    this.orderService.getAllOrders().subscribe((res: any) => {
      this.orders = res;
      this.cdr.detectChanges();
    });
  }

  addOrder() {
    const payload = {
      ...this.order,
      productIds: this.order.productIds.split(',')
    };

    this.orderService.createOrder(payload).subscribe(() => {
      this.fetchOrders(); 
      this.resetForm();
    });
  }

  editOrder(id: string) {
    this.orderService.getOrder(id).subscribe((res: any) => {
      this.order = {
        ...res,
        productIds: res.productIds.join(',')
      };
      this.selectedId = res._id;
    });
  }

  updateOrder() {
    const payload = {
      ...this.order,
      productIds: this.order.productIds.split(',')
    };

    this.orderService.updateOrder(this.selectedId!, payload)
      .subscribe(() => {
        this.fetchOrders(); // ✅ simplified
        this.resetForm();
      });
  }

  deleteOrder(id: string) {
    this.orderService.deleteOrder(id).subscribe(() => {
      this.fetchOrders(); // ✅ simplified
    });
  }

  resetForm() {
    this.order = { userId: '', productIds: '', totalAmount: '' };
    this.selectedId = null;
  }
}