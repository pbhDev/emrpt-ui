import { Routes } from '@angular/router';

// standalone components
import { Landing } from './pages/landing/landing';
import { LoginForm } from './auth/login/login-form';
import { EmployeeCreate } from './pages/employee-create/employee-create';
import { DashboardComponent } from './pages/dashboard/dashboard';

// if you have an AuthGuard (to protect dashboard routes), import it:
// import { AuthGuard } from './core/auth.guard';

export const routes: Routes = [
  // public pages
  { path: '',           component: Landing },
  { path: 'login',      component: LoginForm },
  { path: 'employees/new', component: EmployeeCreate },

  // dashboard (protected)
  {
    path: 'dashboard',
    component: DashboardComponent,
    // canActivate: [AuthGuard],
    children: [
      // Future child routes:
      // { path: '', redirectTo: 'overview', pathMatch: 'full' },
      // { path: 'overview', component: OverviewComponent },
      // { path: 'employees', component: EmployeeListComponent },
    ]
  },

  // fallback
  { path: '**', redirectTo: '' }
];


// import { Routes } from '@angular/router';
// import { DashboardComponent } from './pages/dashboard/dashboard';
//
// export const routes: Routes = [
//   { path: 'loginForm', loadComponent: () => import('./auth/login/login-form').then(m => m.LoginForm) },
//   {
//     path: 'dashboard',
//     loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
//     canActivate: [/* your auth guard here */],
//     children: [
//       { path: '', redirectTo: 'overview', pathMatch: 'full' },
//       // { path: 'overview', component: /* OverviewComponent */ },
//       // { path: 'employees', component: /* EmployeeListComponent */ },
//       // etc.
//     ]
//   },
//   { path: '', redirectTo: '/landing', pathMatch: 'full' },
//   { path: '**', redirectTo: '/landing' }
// ];





// import { Routes } from '@angular/router';
// import { Landing } from './pages/landing/landing';
// import { LoginForm } from './auth/login/login-form';
// import { EmployeeCreate } from './pages/employee-create/employee-create';
//
// export const routes: Routes = [
//   { path: '',     component: Landing },
//   { path: 'login', component: LoginForm },
//   { path: 'employees/new', component: EmployeeCreate },
//   // { path: 'dashboard', loadChildren: ... , canActivate: [AuthGuard] }
//   { path: '**',   redirectTo: '' },
// ];
