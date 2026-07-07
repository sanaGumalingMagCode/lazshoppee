import { Component, OnInit } from '@angular/core';
import { AdminService, Store, User, Category, DashboardStats } from '../admin.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats | null = null;
  activeTab: 'overview' | 'stores' | 'users' | 'categories' = 'overview';
  
  // Stores
  stores: Store[] = [];
  storeFilter: 'all' | 'pending' | 'approved' | 'rejected' | 'deactivated' = 'all';
  
  // Users
  users: User[] = [];
  
  // Categories
  categories: Category[] = [];
  showCategoryForm = false;
  categoryForm: Partial<Category> = {};
  editingCategoryId: string | null = null;
  
  loading = false;
  message = '';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadStats();
    this.loadStores();
    this.loadUsers();
    this.loadCategories();
  }

  loadStats(): void {
    this.adminService.getDashboardStats().subscribe({
      next: (stats) => this.stats = stats,
      error: (err) => console.error('Error loading stats:', err)
    });
  }

  // ========== STORES ==========

  loadStores(): void {
    this.loading = true;
    const filter = this.storeFilter === 'all' ? undefined : this.storeFilter;
    this.adminService.getStores(filter).subscribe({
      next: (stores) => {
        this.stores = stores;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading stores:', err);
        this.loading = false;
      }
    });
  }

  approveStore(storeId: string): void {
    if (confirm('Approve this store?')) {
      this.adminService.approveStore(storeId).subscribe({
        next: () => {
          this.showMessage('Store approved successfully');
          this.loadStores();
          this.loadStats();
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  rejectStore(storeId: string): void {
    const reason = prompt('Enter rejection reason:');
    if (reason) {
      this.adminService.rejectStore(storeId, reason).subscribe({
        next: () => {
          this.showMessage('Store rejected');
          this.loadStores();
          this.loadStats();
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  deactivateStore(storeId: string): void {
    if (confirm('Deactivate this store?')) {
      this.adminService.deactivateStore(storeId).subscribe({
        next: () => {
          this.showMessage('Store deactivated');
          this.loadStores();
          this.loadStats();
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  // ========== USERS ==========

  loadUsers(): void {
    this.loading = true;
    this.adminService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.loading = false;
      }
    });
  }

  toggleUserStatus(user: User): void {
    const action = user.isActive ? 'deactivate' : 'activate';
    if (confirm(`${action.charAt(0).toUpperCase() + action.slice(1)} this user?`)) {
      const request = user.isActive 
        ? this.adminService.deactivateUser(user._id)
        : this.adminService.activateUser(user._id);
      
      request.subscribe({
        next: () => {
          this.showMessage(`User ${action}d successfully`);
          this.loadUsers();
          this.loadStats();
        },
        error: (err) => this.showMessage('Error: ' + err.error.message, true)
      });
    }
  }

  // ========== CATEGORIES ==========

  loadCategories(): void {
    this.adminService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (err) => console.error('Error loading categories:', err)
    });
  }

  openCategoryForm(category?: Category): void {
    if (category) {
      this.categoryForm = { ...category };
      this.editingCategoryId = category._id;
    } else {
      this.categoryForm = { name: '', description: '', icon: '' };
      this.editingCategoryId = null;
    }
    this.showCategoryForm = true;
  }

  closeCategoryForm(): void {
    this.showCategoryForm = false;
    this.categoryForm = { name: '', description: '', icon: '' };
    this.editingCategoryId = null;
  }

  saveCategory(): void {
    if (!this.categoryForm.name) {
      this.showMessage('Category name is required', true);
      return;
    }

    const request = this.editingCategoryId
      ? this.adminService.updateCategory(this.editingCategoryId, this.categoryForm)
      : this.adminService.createCategory(this.categoryForm);

    request.subscribe({
      next: () => {
        this.showMessage(`Category ${this.editingCategoryId ? 'updated' : 'created'} successfully`);
        this.loadCategories();
        this.loadStats();
        this.closeCategoryForm();
      },
      error: (err) => this.showMessage('Error: ' + err.error.message, true)
    });
  }

  deleteCategory(categoryId: string): void {
    if (confirm('Delete this category? Products using this category will need to be reassigned.')) {
      this.adminService.deleteCategory(categoryId).subscribe({
        next: () => {
          this.showMessage('Category deleted successfully');
          this.loadCategories();
          this.loadStats();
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

  getRoleBadgeClass(role: string): string {
    const classes: any = {
      'admin': 'badge-danger',
      'storeOwner': 'badge-primary',
      'customer': 'badge-info'
    };
    return classes[role] || 'badge-secondary';
  }
}
