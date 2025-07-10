import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Router, RouterOutlet} from '@angular/router';
import { AuthService} from '../../core/auth';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent {
  constructor(
    public auth: AuthService,
    private router: Router
  ) {}

  get userName() {
    // Assuming the token payload has "firstName" and "lastName"
    const token = this.auth.token;
    if (!token) return '';
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return `${payload.firstName} ${payload.lastName}`;
    } catch {
      return '';
    }
  }

  // logout() {
  //   this.auth.logout().subscribe(() => {
  //     this.router.navigate(['/login']);
  //   });
  // }
  logout() {
    this.auth.logout().subscribe({
      next: () => {
        //in this.auth.logout() clear token, return this.http.post('/logout', {});
        console.log('Logout successful');
        //  then redirect
        this.router.navigate(['/login']);
      },
      error: err => {
        console.error('Logout failed', err);
        this.router.navigate(['/login']);
      }
    });
  }

}
