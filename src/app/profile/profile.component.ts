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

  constructor(private http: HttpClient) {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.currentUser = JSON.parse(userData);
      this.isLoading = false;
    }
  }

  setView(view: string): void {
    this.currentView = view;
    if (view === 'users' && this.currentUser?.role === 'admin') {
      this.loadAllUsers();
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
}