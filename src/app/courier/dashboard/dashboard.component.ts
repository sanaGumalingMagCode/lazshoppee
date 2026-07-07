import { Component, OnInit } from '@angular/core';
import { CourierService, CourierStats, CourierOrder } from '../../services/courier.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: CourierStats | null = null;
  activeTab: 'overview' | 'my-orders' | 'available' = 'overview';
  
  myOrders: CourierOrder[] = [];
  availableOrders: CourierOrder[] = [];
  selectedOrder: CourierOrder | null = null;
  showOrderDetail = false;
  showStatusUpdate = false;
  showTrackingUpdate = false;
  showDeliveryProof = false;
  
  statusForm = {
    deliveryStatus: '',
    location: '',
    notes: '',
    estimatedDelivery: ''
  };

  trackingForm = {
    location: '',
    notes: ''
  };

  proofForm = {
    receivedBy: '',
    signature: '',
    notes: ''
  };
  
  loading = false;
  message = '';

  constructor(private courierService: CourierService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadMyOrders();
    this.loadAvailableOrders();
  }

  loadStats(): void {
    this.courierService.getStats().subscribe({
      next: (stats) => this.stats = stats,
      error: (err) => console.error('Error loading stats:', err)
    });
  }

  loadMyOrders(): void {
    this.loading = true;
    this.courierService.getMyOrders().subscribe({
      next: (orders) => {
        this.myOrders = orders;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.loading = false;
      }
    });
  }

  loadAvailableOrders(): void {
    this.courierService.getAvailableOrders().subscribe({
      next: (orders) => {
        this.availableOrders = orders;
      },
      error: (err) => console.error('Error loading available orders:', err)
    });
  }

  acceptOrder(orderId: string): void {
    if (confirm('Accept this delivery?')) {
      this.courierService.acceptOrder(orderId).subscribe({
        next: () => {
          this.showMessage('Order accepted successfully');
          this.loadStats();
          this.loadMyOrders();
          this.loadAvailableOrders();
        },
        error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to accept order'), true)
      });
    }
  }

  viewOrderDetail(order: CourierOrder): void {
    this.selectedOrder = order;
    this.showOrderDetail = true;
  }

  closeOrderDetail(): void {
    this.showOrderDetail = false;
    this.selectedOrder = null;
  }

  openStatusUpdate(order: CourierOrder): void {
    this.selectedOrder = order;
    this.statusForm = {
      deliveryStatus: order.deliveryStatus,
      location: '',
      notes: '',
      estimatedDelivery: ''
    };
    this.showStatusUpdate = true;
  }

  closeStatusUpdate(): void {
    this.showStatusUpdate = false;
    this.statusForm = {
      deliveryStatus: '',
      location: '',
      notes: '',
      estimatedDelivery: ''
    };
  }

  updateStatus(): void {
    if (!this.selectedOrder || !this.statusForm.deliveryStatus) {
      this.showMessage('Delivery status is required', true);
      return;
    }

    this.courierService.updateStatus(this.selectedOrder._id, this.statusForm).subscribe({
      next: () => {
        this.showMessage('Status updated successfully');
        this.loadStats();
        this.loadMyOrders();
        this.closeStatusUpdate();
        if (this.showOrderDetail) {
          this.closeOrderDetail();
        }
      },
      error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to update status'), true)
    });
  }

  openTrackingUpdate(order: CourierOrder): void {
    this.selectedOrder = order;
    this.trackingForm = {
      location: '',
      notes: ''
    };
    this.showTrackingUpdate = true;
  }

  closeTrackingUpdate(): void {
    this.showTrackingUpdate = false;
    this.trackingForm = {
      location: '',
      notes: ''
    };
  }

  addTrackingUpdate(): void {
    if (!this.selectedOrder || !this.trackingForm.location) {
      this.showMessage('Location is required', true);
      return;
    }

    this.courierService.addTrackingUpdate(this.selectedOrder._id, this.trackingForm).subscribe({
      next: () => {
        this.showMessage('Tracking update added successfully');
        this.loadMyOrders();
        this.closeTrackingUpdate();
      },
      error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to add tracking update'), true)
    });
  }

  openDeliveryProof(order: CourierOrder): void {
    this.selectedOrder = order;
    this.proofForm = {
      receivedBy: '',
      signature: '',
      notes: ''
    };
    this.showDeliveryProof = true;
  }

  closeDeliveryProof(): void {
    this.showDeliveryProof = false;
    this.proofForm = {
      receivedBy: '',
      signature: '',
      notes: ''
    };
  }

  confirmDelivery(): void {
    if (!this.selectedOrder || !this.proofForm.receivedBy) {
      this.showMessage('Receiver name is required', true);
      return;
    }

    this.courierService.confirmDelivery(this.selectedOrder._id, this.proofForm).subscribe({
      next: () => {
        this.showMessage('Delivery confirmed successfully');
        this.loadStats();
        this.loadMyOrders();
        this.closeDeliveryProof();
        if (this.showOrderDetail) {
          this.closeOrderDetail();
        }
      },
      error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to confirm delivery'), true)
    });
  }

  getOrderTotal(order: CourierOrder): number {
    return order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'pending': 'badge-warning',
      'picked_up': 'badge-info',
      'in_transit': 'badge-primary',
      'out_for_delivery': 'badge-purple',
      'delivered': 'badge-success',
      'failed': 'badge-danger',
      'returned': 'badge-secondary'
    };
    return classes[status] || 'badge-secondary';
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      'pending': 'Pending',
      'picked_up': 'Picked Up',
      'in_transit': 'In Transit',
      'out_for_delivery': 'Out for Delivery',
      'delivered': 'Delivered',
      'failed': 'Failed',
      'returned': 'Returned'
    };
    return labels[status] || status;
  }

  showMessage(msg: string, isError = false): void {
    this.message = msg;
    setTimeout(() => this.message = '', 3000);
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleString();
  }
}
