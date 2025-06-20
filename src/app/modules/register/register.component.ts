import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  form = {
    firstName: '',
    lastName: '',
    birthDate: { day: 1, month: 1, year: 2000 },
    username: '',
    password: '',
    address: ''
  };
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    // Basic validation
    if (!this.form.firstName || !this.form.lastName || 
        !this.form.username || !this.form.password) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    // Validate birth date
    const bd = this.form.birthDate;
    if (bd.year < 1900 || bd.year > new Date().getFullYear() ||
        bd.month < 1 || bd.month > 12 ||
        bd.day < 1 || bd.day > 31) {
      this.errorMessage = 'Invalid birth date';
      return;
    }

    this.errorMessage = '';
    
    this.http.post('http://localhost:3000/api/register', this.form).subscribe({
      next: (res: any) => {
        if (res.success) {
          localStorage.setItem('currentUser', JSON.stringify(res.user));
          localStorage.setItem('loginTime', new Date().toISOString());
          this.router.navigate(['/home']);
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.error || 'Registration failed';
        console.error('Registration error:', err);
      }
    });
  }
}