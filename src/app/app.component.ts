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
  private isBrowser: boolean = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

  constructor(private http: HttpClient, private router: Router) {}

  get isLoggedIn(): boolean {
    return this.isBrowser ? localStorage.getItem('currentUser') !== null : false;
  }

  get currentUser(): any {
    if (!this.isBrowser) return null;
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  get loginTime(): Date | null {
    if (!this.isBrowser) return null;
    const time = localStorage.getItem('loginTime');
    return time ? new Date(time) : null;
  }

  logout(): void {
    if (!this.isBrowser) return;
    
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