import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { LoginForm } from './auth/login/login-form';
import { EmployeeCreate } from './pages/employee-create/employee-create';

export const routes: Routes = [
  { path: '',     component: Landing },
  { path: 'login', component: LoginForm },
  { path: 'employees/new', component: EmployeeCreate },
  // { path: 'dashboard', loadChildren: ... , canActivate: [AuthGuard] }
  { path: '**',   redirectTo: '' },
];
