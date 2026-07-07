import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CustomerService, CustomerProfile, Order, CustomerStats } from '../customer.service';
import { MessageService, Message } from '../../services/message.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: CustomerStats | null = null;
  activeTab: 'overview' | 'profile' | 'orders' | 'messages' = 'overview';
  
  // Profile
  profile: CustomerProfile | null = null;
  showProfileForm = false;
  profileForm: Partial<CustomerProfile> & { 
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    }
  } = {
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  };
  
  // Orders
  orders: Order[] = [];
  selectedOrder: Order | null = null;
  showOrderDetail = false;
  
  // Messages
  messages: Message[] = [];
  unreadCount = 0;
  showMessageForm = false;
  messageForm = {
    recipientId: '',
    storeId: '',
    storeName: '',
    subject: '',
    message: ''
  };
  selectedMessage: Message | null = null;
  showMessageDetail = false;
  
  loading = false;
  message = '';

  constructor(
    private customerService: CustomerService,
    private messageService: MessageService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadProfile();
    this.loadOrders();
    this.loadMessages();
    this.loadUnreadCount();

    // Check for query parameters to open message form
    this.route.queryParams.subscribe(params => {
      if (params['tab']) {
        this.activeTab = params['tab'];
      }
      if (params['action'] === 'compose' && params['storeId']) {
        setTimeout(() => {
          this.openMessageForm(
            params['storeId'],
            params['storeName'],
            params['storeOwnerId']
          );
          if (params['productName']) {
            this.messageForm.subject = `Question about ${params['productName']}`;
          }
        }, 500);
      }
    });
  }

  loadStats(): void {
    this.customerService.getDashboardStats().subscribe({
      next: (stats) => this.stats = stats,
      error: (err) => console.error('Error loading stats:', err)
    });
  }

  // ========== PROFILE ==========

  loadProfile(): void {
    this.customerService.getProfile().subscribe({
      next: (profile) => this.profile = profile,
      error: (err) => console.error('Error loading profile:', err)
    });
  }

  openProfileForm(): void {
    if (this.profile) {
      this.profileForm = { 
        ...this.profile,
        address: this.profile.address ? { ...this.profile.address } : {
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: ''
        }
      };
    }
    this.showProfileForm = true;
  }

  closeProfileForm(): void {
    this.showProfileForm = false;
    this.profileForm = {
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      }
    };
  }

  saveProfile(): void {
    if (!this.profileForm.firstName || !this.profileForm.lastName) {
      this.showMessage('First name and last name are required', true);
      return;
    }

    this.customerService.updateProfile(this.profileForm).subscribe({
      next: (response) => {
        this.showMessage('Profile updated successfully');
        this.loadProfile();
        this.closeProfileForm();
      },
      error: (err) => this.showMessage('Error: ' + err.error.message, true)
    });
  }

  deleteAccount(): void {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      const confirmation = prompt('Type "DELETE" to confirm account deletion:');
      if (confirmation === 'DELETE') {
        this.customerService.deleteAccount().subscribe({
          next: () => {
            this.showMessage('Account deleted successfully');
            // Redirect to login after a delay
            setTimeout(() => window.location.href = '/auth/login', 2000);
          },
          error: (err) => this.showMessage('Error: ' + err.error.message, true)
        });
      }
    }
  }

  // ========== ORDERS ==========

  loadOrders(): void {
    this.loading = true;
    this.customerService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.loading = false;
      }
    });
  }

  viewOrderDetail(order: Order): void {
    this.selectedOrder = order;
    this.showOrderDetail = true;
  }

  closeOrderDetail(): void {
    this.showOrderDetail = false;
    this.selectedOrder = null;
  }

  cancelOrder(orderId: string): void {
    if (confirm('Cancel this order?')) {
      this.customerService.cancelOrder(orderId).subscribe({
        next: () => {
          this.showMessage('Order cancelled successfully');
          this.loadOrders();
          this.loadStats();
          if (this.selectedOrder && this.selectedOrder._id === orderId) {
            this.selectedOrder.status = 'cancelled';
          }
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  getOrderTotal(order: Order): number {
    return order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  // ========== MESSAGES ==========

  loadMessages(): void {
    this.messageService.getInbox().subscribe({
      next: (messages) => {
        this.messages = messages;
      },
      error: (err) => console.error('Error loading messages:', err)
    });
  }

  loadUnreadCount(): void {
    this.messageService.getUnreadCount().subscribe({
      next: (data) => {
        this.unreadCount = data.count;
      },
      error: (err) => console.error('Error loading unread count:', err)
    });
  }

  openMessageForm(storeId?: string, storeName?: string, storeOwnerId?: string): void {
    this.messageForm = {
      recipientId: storeOwnerId || '',
      storeId: storeId || '',
      storeName: storeName || '',
      subject: '',
      message: ''
    };
    this.showMessageForm = true;
  }

  closeMessageForm(): void {
    this.showMessageForm = false;
    this.messageForm = {
      recipientId: '',
      storeId: '',
      storeName: '',
      subject: '',
      message: ''
    };
  }

  sendMessage(): void {
    if (!this.messageForm.subject || !this.messageForm.message) {
      this.showMessage('Subject and message are required', true);
      return;
    }

    if (!this.messageForm.recipientId || !this.messageForm.storeId) {
      this.showMessage('Store information is required', true);
      return;
    }

    this.messageService.sendMessage({
      recipientId: this.messageForm.recipientId,
      storeId: this.messageForm.storeId,
      subject: this.messageForm.subject,
      message: this.messageForm.message
    }).subscribe({
      next: () => {
        this.showMessage('Message sent successfully');
        this.loadMessages();
        this.closeMessageForm();
      },
      error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to send message'), true)
    });
  }

  viewMessage(message: Message): void {
    this.selectedMessage = message;
    this.showMessageDetail = true;
    
    // Mark as read if unread
    if (!message.isRead) {
      this.messageService.markAsRead(message._id!).subscribe({
        next: () => {
          message.isRead = true;
          this.loadUnreadCount();
        },
        error: (err) => console.error('Error marking as read:', err)
      });
    }
  }

  closeMessageDetail(): void {
    this.showMessageDetail = false;
    this.selectedMessage = null;
  }

  replyToMessage(message: Message): void {
    this.closeMessageDetail();
    this.openMessageForm(
      message.store._id,
      message.store.name,
      message.sender._id
    );
    this.messageForm.subject = 'Re: ' + message.subject;
  }

  deleteMessage(messageId: string): void {
    if (confirm('Delete this message?')) {
      this.messageService.deleteMessage(messageId).subscribe({
        next: () => {
          this.showMessage('Message deleted');
          this.loadMessages();
          this.loadUnreadCount();
          if (this.selectedMessage && this.selectedMessage._id === messageId) {
            this.closeMessageDetail();
          }
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  // ========== UTILS ==========

  showMessage(msg: string, isError = false): void {
    this.message = msg;
    setTimeout(() => this.message = '', 3000);
  }

  getStatusBadgeClass(status: string): string {
    const classes: any = {
      'pending': 'badge-warning',
      'processing': 'badge-info',
      'shipped': 'badge-primary',
      'delivered': 'badge-success',
      'cancelled': 'badge-secondary'
    };
    return classes[status] || 'badge-secondary';
  }

  getDeliveryStatusBadgeClass(status: string): string {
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

  getDeliveryStatusLabel(status: string): string {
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
}
