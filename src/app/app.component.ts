import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TP2Angular';

  constructor(private http: HttpClient, private router: Router) {}

  get isLoggedIn(): boolean {
    return localStorage.getItem('currentUser') !== null;
  }

  get currentUser(): any {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  get loginTime(): Date | null {
    const time = localStorage.getItem('loginTime');
    return time ? new Date(time) : null;
  }

  logout(): void {
    this.http.post('http://localhost:3000/api/logout', {}).subscribe({
      next: () => {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginTime');
        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Logout error:', err);
      }
    });
  }
}