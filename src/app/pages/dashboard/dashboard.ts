import { Component, output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {Router, RouterModule, RouterOutlet} from '@angular/router';
import { AuthService} from '../../core/auth';
import {EmployeeCreate} from '../employee-create/employee-create';
import {MatButton} from '@angular/material/button';
import {MatToolbar} from '@angular/material/toolbar';
import {Scheduling} from './scheduling/scheduling';
import {Patients} from './patients/patients';
import {MainPanel} from './main-panel/main-panel';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {TokenInterceptor} from '../../core/token.interceptor';



@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule,MainPanel, HttpClientModule,],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  providers:[ {
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]

})
export class DashboardComponent {
  constructor(
    public auth: AuthService,

    private router: Router
  ) {

    // this.ngOnInit();
  }
  // whether the Employees Mgt menu is open
  menuOpen = false;


  formSelectedDash:string ='Scheduling'
  // toggle the dropdown menu
  toggleMenu() {

    if(this.getAdminRole() != null && (this.getAdminRole() == "ADMIN" || this.getAdminRole() == "MANAGER")){
      this.menuOpen = !this.menuOpen;
    }
  }

  onItemClicked(item: string)  {
    this.formSelectedDash = item;
  }



  // firstName = '';
  // lastName  = '';
  //
  // ngOnInit() {
  //   const token = localStorage.getItem('jwt');
  //   if (token) {
  //     const payload = JSON.parse(atob(token.split('.')[1]));
  //     this.firstName = payload.firstName;
  //     this.lastName  = payload.lastName;
  //   }
  // }

  getAdminRole(): string{
    // Assuming the token payload has "firstName" and "lastName"
    const token = this.auth.token;
    if (!token) return '';
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.Role;
    } catch {
      return '';
    }

  }

  // navigate when a menu item is clicked
  onSelect(action: 'add' | 'edit' | 'delete') {
    this.menuOpen = false;
    if(this.getAdminRole() != null && (this.getAdminRole() == "ADMIN" || this.getAdminRole() == "MANAGER")){

      switch (action) {
        case 'add':
          // this.formShow = true;
          this.onItemClicked('Employees')
          //this.formSelectedDash = 'employees';
          console.log('Create Employee form selected');
          //this.router.navigate(['employees','new']);
          break;
        // TODO next: handle edit and delete...
      }
    }

  }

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
