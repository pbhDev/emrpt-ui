import { Routes } from '@angular/router';

// standalone components
import { Landing } from './pages/landing/landing';
import { LoginForm } from './auth/login/login-form';
import { EmployeeCreate } from './pages/employee-create/employee-create';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { RouterModule }  from '@angular/router';
import { AuthGuard } from './auth/auth.guard';


export const routes: Routes = [
  // public pages
  { path: '',           component: Landing },
  { path: 'login',      component: LoginForm },

  // protected pages
  //  { path: 'employees/new',
  //    component: EmployeeCreate,
  //    canActivate: [AuthGuard],
  //    data: { roles: ['ADMIN','MANAGER'] }
  // },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      // Future child routes:
      // { path: '', redirectTo: 'overview', pathMatch: 'full' },
      // { path: 'overview', component: OverviewComponent },
      { path: 'employees', component: EmployeeCreate },
    ]
  },
  // fallback
  { path: '**', redirectTo: '' }
];
