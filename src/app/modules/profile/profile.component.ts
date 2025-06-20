import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  currentView: string = 'infos';
  currentUser: any;
  isLoading: boolean = true;
  showPassword: boolean = false;
  
  // User management properties
  allUsers: any[] = [];
  searchTerm: string = '';
  isEditing: boolean = false;
  editedUser: any = null;
  newUser: any = {
    firstName: '',
    lastName: '',
    username: '',
    password: '',
    role: 'client',
    address: '',
    birthDate: { day: 1, month: 1, year: 2000 }
  };

  // Stock management properties
  allProducts: any[] = [];
  productSearchTerm: string = '';
  isEditingProduct: boolean = false;
  editedProduct: any = null;
  newProduct: any = {
    _productID: '',
    _productTitle: '',
    imageUrl: 'assets/images/default-product.jpg',
    _productCategory: '',
    _prouctPrice: '',
    _productQuantity: 0
  };
  lowStockThreshold: number = 5;
  lowStockProducts: any[] = [];
  showLowStockOnly: boolean = false;

  //image upload
  selectedFile: File | null = null;
  uploadingImage: boolean = false;

  //new features
  specialOffers: any[] = [];
  purchaseHistory: any[] = [];
  trackedOrder: any = null;
  orderTrackingId: string = '';

  constructor(private http: HttpClient) {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.currentUser = JSON.parse(userData);
      this.isLoading = false;
    }

    // Load user-specific data
    this.loadPurchaseHistory();
    if (this.currentUser.role === 'admin' || this.currentUser.role === 'gerant') {
      this.loadSpecialOffers();
    }
  }

  setView(view: string): void {
  this.currentView = view;
  if (view === 'users' && this.currentUser?.role === 'admin') {
    this.loadAllUsers();
  }
  if (view === 'stock' && (this.currentUser?.role === 'admin' || this.currentUser?.role === 'gerant')) {
    this.loadAllProducts();
  }
}

  getFormattedBirthDate(birthDate: any): string {
    if (!birthDate) return 'Not specified';
    const { day, month, year } = birthDate;
    return `${day}/${month}/${year}`;
  }

  loadAllUsers(): void {
    this.http.get<any[]>('http://localhost:3000/api/users?includePassword=true').subscribe({
      next: (users) => {
        this.allUsers = users;
      },
      error: (err) => {
        console.error('Error loading users:', err);
      }
    });
  }

  searchUsers(): void {
    if (!this.searchTerm) {
      this.loadAllUsers();
      return;
    }
    this.allUsers = this.allUsers.filter(user => 
      user.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  startEdit(user: any): void {
    this.isEditing = true;
    this.editedUser = { ...user };
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editedUser = null;
  }

  saveUser(): void {
  const headers = new HttpHeaders({
    'x-username': this.currentUser.username  // This is correct
  });

  this.http.put(`http://localhost:3000/api/users/${this.editedUser.userId}`, 
    this.editedUser, { headers }).subscribe({
    next: () => {
      this.loadAllUsers();
      this.isEditing = false;
      this.editedUser = null;
    },
    error: (err) => {
      console.error('Error updating user:', err);
    }
  });
}

  deleteUser(userId: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      const headers = new HttpHeaders({
        'x-username': this.currentUser.username
      });

      this.http.delete(`http://localhost:3000/api/users/${userId}`, { headers })
        .subscribe({
          next: () => {
            this.loadAllUsers();
          },
          error: (err) => {
            console.error('Error deleting user:', err);
          }
        });
    }
  }

  createUser(): void {
  const headers = new HttpHeaders({
    'x-username': this.currentUser.username
  });

  this.http.post('http://localhost:3000/api/admin/users', this.newUser, { headers }).subscribe({
    next: () => {
      this.loadAllUsers();
      this.resetNewUserForm();
    },
    error: (err) => {
      console.error('Error creating user:', err);
    }
  });
}

  resetNewUserForm(): void {
    this.newUser = {
      firstName: '',
      lastName: '',
      username: '',
      password: '',
      role: 'client',
      address: '',
      birthDate: { day: 1, month: 1, year: 2000 }
    };
  }

  // Stock management methods
  loadAllProducts(): void {
    this.http.get<any[]>('http://localhost:3000/api/products').subscribe({
      next: (products) => {
        this.allProducts = products;
        this.checkLowStock();
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  checkLowStock(): void {
    this.http.get<any[]>(`http://localhost:3000/api/products/low-stock?threshold=${this.lowStockThreshold}`).subscribe({
      next: (products) => {
        this.lowStockProducts = products;
        if (products.length > 0) {
          this.showLowStockAlert(products);
        }
      },
      error: (err) => {
        console.error('Error checking low stock:', err);
      }
    });
  }

  showLowStockAlert(products: any[]): void {
    const productNames = products.map(p => p._productTitle).join(', ');
    alert(`ATTENTION: Low stock alert for: ${productNames}`);
  }

  searchProducts(): void {
    if (!this.productSearchTerm) {
      this.loadAllProducts();
      return;
    }
    this.allProducts = this.allProducts.filter(product => 
      product._productTitle.toLowerCase().includes(this.productSearchTerm.toLowerCase()) ||
      product._productID.toLowerCase().includes(this.productSearchTerm.toLowerCase()) ||
      product._productCategory.toLowerCase().includes(this.productSearchTerm.toLowerCase())
    );
  }

  startEditProduct(product: any): void {
    this.isEditingProduct = true;
    this.editedProduct = { ...product };
    this.selectedFile = null; // Reset any selected file when starting to edit
  }

  cancelEditProduct(): void {
    this.isEditingProduct = false;
    this.editedProduct = null;
  }

  saveProduct(): void {
    if (this.editedProduct) {
      // Validate required fields
      if (!this.editedProduct._productID || 
          !this.editedProduct._productTitle || 
          !this.editedProduct._productCategory || 
          !this.editedProduct._prouctPrice || 
          this.editedProduct._productQuantity === undefined) {
        alert('Please fill all required fields');
        return;
      }

      this.http.put(`http://localhost:3000/api/products/${this.editedProduct._productID}`, 
        this.editedProduct).subscribe({
        next: (updatedProduct) => {
          this.loadAllProducts();
          this.isEditingProduct = false;
          this.editedProduct = null;
        },
        error: (err) => {
          console.error('Error updating product:', err);
          alert('Error updating product: ' + (err.error?.error || err.message));
        }
      });
    }
  }

  deleteProduct(productId: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.http.delete(`http://localhost:3000/api/products/${productId}`)
        .subscribe({
          next: () => {
            this.loadAllProducts();
          },
          error: (err) => {
            console.error('Error deleting product:', err);
          }
        });
    }
  }

  createProduct(): void {
    // Make sure we have all required fields
    if (!this.newProduct._productID || 
        !this.newProduct._productTitle || 
        !this.newProduct._productCategory || 
        !this.newProduct._prouctPrice || 
        this.newProduct._productQuantity === undefined) {
      alert('Please fill all required fields');
      return;
    }

    this.http.post('http://localhost:3000/api/products', this.newProduct).subscribe({
      next: (createdProduct) => {
        this.loadAllProducts();
        this.resetNewProductForm();
        this.isEditingProduct = false;
      },
      error: (err) => {
        console.error('Error creating product:', err);
        alert('Error creating product: ' + (err.error?.error || err.message));
      }
    });
  }

  resetNewProductForm(): void {
    this.newProduct = {
      _productID: '',
      _productTitle: '',
      imageUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=',
      _productCategory: '',
      _prouctPrice: '',
      _productQuantity: 0
    };
    this.selectedFile = null;
  }

  //image upload
  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  uploadImage(): void {
    if (!this.selectedFile) return;

    this.uploadingImage = true;
    
    const reader = new FileReader();
    reader.onload = (event: any) => {
      if (this.editedProduct) {
        this.editedProduct.imageUrl = event.target.result;
      } else {
        this.newProduct.imageUrl = event.target.result;
      }
      this.uploadingImage = false;
      this.selectedFile = null;
    };
    reader.readAsDataURL(this.selectedFile);
  }

  //new features
  loadSpecialOffers(): void {
    this.http.get<any[]>('http://localhost:3000/api/offers').subscribe({
      next: (offers) => {
        this.specialOffers = offers;
      },
      error: (err) => {
        console.error('Error loading offers:', err);
      }
    });
  }

  loadPurchaseHistory(): void {
    if (!this.currentUser) return;
    
    this.http.get<any[]>(`http://localhost:3000/api/orders/${this.currentUser.userId}`).subscribe({
      next: (orders) => {
        this.purchaseHistory = orders;
      },
      error: (err) => {
        console.error('Error loading purchase history:', err);
      }
    });
  }

  trackOrder(): void {
    if (!this.orderTrackingId) return;
    
    this.http.get<any>(`http://localhost:3000/api/orders/track/${this.orderTrackingId}`).subscribe({
      next: (order) => {
        this.trackedOrder = order;
      },
      error: (err) => {
        console.error('Error tracking order:', err);
        alert('Order not found');
      }
    });
  }

  createOffer(): void {
    const newOffer = {
      id: `offer-${Date.now()}`,
      title: 'Special Discount',
      description: 'Limited time offer!',
      discount: '20%',
      validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 1 week from now
    };
    
    this.http.post('http://localhost:3000/api/offers', newOffer).subscribe({
      next: () => {
        this.loadSpecialOffers();
      },
      error: (err) => {
        console.error('Error creating offer:', err);
      }
    });
  }

  deleteOffer(offerId: string): void {
    this.http.delete(`http://localhost:3000/api/offers/${offerId}`).subscribe({
      next: () => {
        this.loadSpecialOffers();
      },
      error: (err) => {
        console.error('Error deleting offer:', err);
      }
    });
  }

  getOrderStatusClass(status: string): string {
    switch (status) {
      case 'delivered': return 'status-delivered';
      case 'sent': return 'status-sent';
      default: return 'status-processing';
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  }
}