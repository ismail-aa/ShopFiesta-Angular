import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  currentView: string = 'infos';
  currentUser: any;
  isLoading: boolean = true;

  constructor(private http: HttpClient) {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.currentUser = JSON.parse(userData);
      this.isLoading = false;
    }
  }

  setView(view: string): void {
    this.currentView = view;
  }

  // Will be used later for other views
  getFormattedBirthDate(): string {
    if (!this.currentUser?.birthDate) return 'Not specified';
    const { day, month, year } = this.currentUser.birthDate;
    return `${day}/${month}/${year}`;
  }
}