import { Routes } from '@angular/router';

// standalone components
import { Landing } from './pages/landing/landing';
import { LoginForm } from './auth/login/login-form';
import { EmployeeCreate } from './pages/dashboard/employee-create/employee-create';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { RouterModule }  from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import {InsuranceAddForm} from './pages/dashboard/insurance/insurance-add-form/insurance-add-form';
import {PatientsSearchForm} from './pages/dashboard/patients/patients-search-form/patients-search-form';
import {PatientsAddForm} from './pages/dashboard/patients/patients-add-form/patients-add-form';
import {Scheduling} from './pages/dashboard/scheduling/scheduling';
import {EmployeeSearchForm} from './pages/dashboard/employee-search-form/employee-search-form';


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
      { path: 'employees-search', component: EmployeeSearchForm },
      { path: 'employees-add', component: EmployeeCreate },
      { path: 'scheduling', component: Scheduling },
      { path: 'insurance',
        children:[
          { path: 'new', component: InsuranceAddForm }
        ]
      },
      { path: 'patients',
        children:[
          { path: 'search', component: PatientsSearchForm },
          { path: 'new', component: PatientsAddForm },
          { path: 'send-message', component: PatientsSearchForm }
        ]
      },
    ]
  },
  // fallback
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' }
];
