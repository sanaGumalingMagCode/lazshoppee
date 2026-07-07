import { Component, OnInit } from '@angular/core';
import { StoreOwnerService, Store, Product, StoreOwnerStats } from '../store-owner.service';
import { MessageService, Message } from '../../services/message.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: StoreOwnerStats | null = null;
  activeTab: 'overview' | 'store' | 'products' | 'messages' = 'overview';
  
  // Store
  hasStore = false;
  store: Store | null = null;
  showStoreForm = false;
  storeForm: Partial<Store> & {
    location: {
      address: string;
      latitude: number;
      longitude: number;
    }
  } = {
    location: {
      address: '',
      latitude: 14.5995, // Manila default
      longitude: 120.9842
    }
  };
  map: L.Map | null = null;
  marker: L.Marker | null = null;
  
  // Products
  products: Product[] = [];
  showProductForm = false;
  productForm: Partial<Product> = {};
  editingProductId: string | null = null;
  
  // Messages
  messages: Message[] = [];
  unreadCount = 0;
  showMessageDetail = false;
  selectedMessage: Message | null = null;
  showReplyForm = false;
  replyForm = {
    recipientId: '',
    storeId: '',
    subject: '',
    message: ''
  };
  
  loading = false;
  message = '';
  mapInitialized = false;

  constructor(
    private storeOwnerService: StoreOwnerService,
    private messageService: MessageService
  ) {
    // Fix Leaflet default icon path issue
    const iconRetinaUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png';
    const iconUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png';
    const shadowUrl = 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png';
    
    const DefaultIcon = L.icon({
      iconRetinaUrl,
      iconUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });
    
    L.Marker.prototype.options.icon = DefaultIcon;
  }

  ngOnInit(): void {
    this.loadStats();
    this.loadMessages();
    this.loadUnreadCount();
  }

  loadStats(): void {
    this.storeOwnerService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.hasStore = stats.hasStore;
        if (stats.store) {
          this.store = stats.store;
        }
        // Only load products if store exists
        if (this.hasStore) {
          this.loadProducts();
        }
      },
      error: (err) => console.error('Error loading stats:', err)
    });
  }

  // ========== STORE ==========

  openStoreForm(): void {
    if (this.store) {
      // Copy existing store data
      this.storeForm = { 
        ...this.store,
        location: { 
          address: this.store.location?.address || '',
          latitude: this.store.location?.latitude || 14.5995,
          longitude: this.store.location?.longitude || 120.9842
        }
      };
    } else {
      // New store with default Manila coordinates
      this.storeForm = {
        name: '',
        description: '',
        contactEmail: '',
        contactPhone: '',
        location: {
          address: '',
          latitude: 14.5995,
          longitude: 120.9842
        }
      };
    }
    this.showStoreForm = true;
    this.mapInitialized = false;
    
    // Initialize map after DOM is ready
    setTimeout(() => {
      this.initializeMap();
    }, 100);
  }

  closeStoreForm(): void {
    this.showStoreForm = false;
    this.mapInitialized = false;
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.marker = null;
    }
  }

  initializeMap(): void {
    // Prevent multiple initializations
    if (this.mapInitialized) {
      console.log('Map already initialized, skipping...');
      return;
    }

    // Clean up existing map
    if (this.map) {
      this.map.remove();
      this.map = null;
      this.marker = null;
    }

    const mapElement = document.getElementById('store-map');
    if (!mapElement) {
      console.error('Map container not found!');
      return;
    }

    // Check if map container already has a Leaflet instance
    const container = L.DomUtil.get('store-map');
    if (container && (container as any)._leaflet_id) {
      console.log('Removing existing Leaflet instance...');
      (container as any)._leaflet_id = null;
    }

    try {
      // Validate coordinates with defaults
      let lat = this.storeForm.location.latitude || 14.5995;
      let lng = this.storeForm.location.longitude || 120.9842;

      // Ensure coordinates are valid numbers
      if (isNaN(lat) || isNaN(lng)) {
        console.warn('Invalid coordinates detected, using Manila defaults');
        lat = 14.5995;
        lng = 120.9842;
        this.storeForm.location.latitude = lat;
        this.storeForm.location.longitude = lng;
      }

      console.log('Initializing map at:', lat, lng);

      // Create map
      this.map = L.map('store-map', {
        center: [lat, lng],
        zoom: 13,
        scrollWheelZoom: true,
        dragging: true,
        touchZoom: true,
        zoomControl: true
      });

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
        minZoom: 3
      }).addTo(this.map);

      // Add marker
      this.marker = L.marker([lat, lng], {
        draggable: true
      }).addTo(this.map);

      // Mark as initialized
      this.mapInitialized = true;

      // Force resize after a short delay
      setTimeout(() => {
        if (this.map) {
          this.map.invalidateSize();
          console.log('Map resized');
        }
      }, 200);

      // Update coordinates when marker is dragged
      if (this.marker) {
        this.marker.on('dragend', (event: any) => {
          const position = event.target.getLatLng();
          this.storeForm.location.latitude = position.lat;
          this.storeForm.location.longitude = position.lng;
          console.log('Marker moved to:', position.lat, position.lng);
        });
      }

      // Click on map to move marker
      this.map.on('click', (e: L.LeafletMouseEvent) => {
        if (this.marker) {
          this.marker.setLatLng(e.latlng);
          this.storeForm.location.latitude = e.latlng.lat;
          this.storeForm.location.longitude = e.latlng.lng;
          console.log('Map clicked, marker moved to:', e.latlng.lat, e.latlng.lng);
        }
      });

      console.log('Map initialized successfully');

    } catch (error) {
      console.error('Error initializing map:', error);
      this.mapInitialized = false;
    }
  }

  saveStore(): void {
    if (!this.storeForm.name || !this.storeForm.description || !this.storeForm.location.address) {
      this.showMessage('Please fill in all required fields', true);
      return;
    }

    const request = this.store
      ? this.storeOwnerService.updateMyStore(this.storeForm)
      : this.storeOwnerService.createStore(this.storeForm);

    request.subscribe({
      next: (response) => {
        this.showMessage(response.message);
        this.loadStats();
        this.closeStoreForm();
      },
      error: (err) => this.showMessage('Error: ' + err.error.message, true)
    });
  }

  // ========== PRODUCTS ==========

  loadProducts(): void {
    if (!this.hasStore) {
      this.products = [];
      return;
    }
    this.loading = true;
    this.storeOwnerService.getMyProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.products = [];
        this.loading = false;
      }
    });
  }

  openProductForm(product?: Product): void {
    if (product) {
      this.productForm = { ...product };
      this.editingProductId = product._id!;
    } else {
      this.productForm = {
        name: '',
        price: 0,
        imageURL: '',
        description: '',
        stock: 0
      };
      this.editingProductId = null;
    }
    this.showProductForm = true;
  }

  closeProductForm(): void {
    this.showProductForm = false;
    this.productForm = {};
    this.editingProductId = null;
  }

  saveProduct(): void {
    if (!this.productForm.name || !this.productForm.price || !this.productForm.imageURL) {
      this.showMessage('Please fill in all required fields', true);
      return;
    }

    const request = this.editingProductId
      ? this.storeOwnerService.updateProduct(this.editingProductId, this.productForm)
      : this.storeOwnerService.createProduct(this.productForm);

    request.subscribe({
      next: (response) => {
        this.showMessage(response.message);
        this.loadProducts();
        this.loadStats();
        this.closeProductForm();
      },
      error: (err) => this.showMessage('Error: ' + err.error.message, true)
    });
  }

  deleteProduct(productId: string): void {
    if (confirm('Delete this product?')) {
      this.storeOwnerService.deleteProduct(productId).subscribe({
        next: (response) => {
          this.showMessage(response.message);
          this.loadProducts();
          this.loadStats();
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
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

  openReplyForm(message: Message): void {
    this.replyForm = {
      recipientId: message.sender._id,
      storeId: message.store._id,
      subject: 'Re: ' + message.subject,
      message: ''
    };
    this.closeMessageDetail();
    this.showReplyForm = true;
  }

  closeReplyForm(): void {
    this.showReplyForm = false;
    this.replyForm = {
      recipientId: '',
      storeId: '',
      subject: '',
      message: ''
    };
  }

  sendReply(): void {
    if (!this.replyForm.subject || !this.replyForm.message) {
      this.showMessage('Subject and message are required', true);
      return;
    }

    this.messageService.sendMessage({
      recipientId: this.replyForm.recipientId,
      storeId: this.replyForm.storeId,
      subject: this.replyForm.subject,
      message: this.replyForm.message
    }).subscribe({
      next: () => {
        this.showMessage('Reply sent successfully');
        this.loadMessages();
        this.closeReplyForm();
      },
      error: (err) => this.showMessage('Error: ' + (err.error?.message || 'Failed to send reply'), true)
    });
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
      'approved': 'badge-success',
      'rejected': 'badge-danger',
      'deactivated': 'badge-secondary'
    };
    return classes[status] || 'badge-secondary';
  }
}
