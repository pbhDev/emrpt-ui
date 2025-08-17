import {Component, EventEmitter, Output, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import {Router, RouterModule} from '@angular/router';
import { AuthService} from '../../core/auth.service';
import {EmployeeCreate} from './employee-create/employee-create';
import {MatButton} from '@angular/material/button';
import {MatToolbar} from '@angular/material/toolbar';
import {Scheduling} from './scheduling/scheduling';
import {Patients} from './patients/patients';
import {MainPanel} from './main-panel/main-panel';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';
import {TokenInterceptor} from '../../core/token.interceptor';
import {SidePanel} from './side-panel/side-panel/side-panel';
import {EmployeeDto, EmployeeService, Page} from '../../core/employee.service';
import {PatientDto} from '../../core/patient.service';
import {InsuranceAddForm} from './insurance/insurance-add-form/insurance-add-form';
import {PatientsSearchForm} from './patients/patients-search-form/patients-search-form';


interface MenuOpen {
  menuOpenManagement: boolean;
  menuOpenScheduling: boolean;
  menuOpenPatients: boolean;
}
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  providers:[ {
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]

})

export class DashboardComponent {
  //list of employees having items (appointments) in their calendars
  listOfEmployeesSelected: Array<String> = [];
  employeesPage?: Page<EmployeeDto>;
  errorMsg: string | null = null;

  @Output() employeeCalendarSelected = new EventEmitter<Array<String>>();


  constructor(
    public authService: AuthService,
    public employeeService: EmployeeService,
    private router: Router
  ) {

  }
  ngOnInit() {
    this.loadEmployeesPage(0);
  }

  // loadEmployees(page = 0) {
  //   this.employeeService
  //     .getAllEmployees(page, 20, 'lastName,asc')
  //     .subscribe(pageData => {
  //       this.employeesPage = pageData;
  //     });
  // }

  loadEmployeesPage(pageIndex: number) {
    this.menuOpen.set({...this.menuOpen(), menuOpenScheduling: true}) ;
    this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:true}) ;

    if (pageIndex < 0 || (this.employeesPage && pageIndex >= this.employeesPage.totalPages)) {
      return;
    }

    this.employeeService.getAllEmployees(pageIndex,5, 'lastName,desc').subscribe(page => {
      this.employeesPage = page;
    });
  }


  // whether the Employees Mgt menu is open
  menuOpen = signal({
    menuOpenManagement: false,
    menuOpenScheduling: false,
    menuOpenPatients: false,
    menuOpenSelectCalendars: false
  });
  menuCalendarOpen = signal({
    menuOpenSelectCalendars: false
  });
 // menuOpen = false

  // formSelectedDash:string ='Scheduling'
  formSelectedDash = signal('Scheduling')

  getAdminRole(): string{
    // Assuming the token payload has "firstName" and "lastName"
    const token = this.authService.token;
    if (!token) return '';
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.Role;
    } catch {
      return '';
    }

  }

  onItemClicked(item: string)  {
    // this.formSelectedDash.set(item);
    this.listOfEmployeesSelected.push(item)
    this.employeeCalendarSelected.emit(this.listOfEmployeesSelected);
    console.log(item);
    this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:true}) ;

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


  // toggle the dropdown menu
  toggleMenu(action: 'Scheduling' | 'Patients' | 'Management'| 'SelectCalendars') {

    switch (action) {
      case 'Management':
        if(this.getAdminRole() != null && (this.getAdminRole() == "ADMIN" || this.getAdminRole() == "MANAGER")){
          this.menuOpen.set({...this.menuOpen(), menuOpenManagement: !this.menuOpen().menuOpenManagement}) ;
          // console.log('toggleMenu  clicked');
          // console.log('Role  = '+this.getAdminRole());

        }
        console.log('Create Employee form selected');
        //this.router.navigate(['employees','new']);
        break;
      case 'Scheduling':
        this.formSelectedDash.set('Scheduling')
        this.menuOpen.set({...this.menuOpen(), menuOpenScheduling: !this.menuOpen().menuOpenScheduling}) ;
        this.menuOpen.set({...this.menuOpen(),menuOpenSelectCalendars: false}) ;
        break;
      case 'Patients':
        this.menuOpen.set({...this.menuOpen(), menuOpenPatients: !this.menuOpen().menuOpenPatients}) ;
        break;
       case 'SelectCalendars':
         this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:!this.menuCalendarOpen().menuOpenSelectCalendars}) ;
         // this.menuOpen.set({...this.menuOpen(),menuOpenSelectCalendars: !this.menuOpen().menuOpenSelectCalendars}) ;
        break;
      // TODO next: handle edit and delete...
    }

  }

  onSelectScheduling(action: 'All Calendars' | 'SelectCalendars' | 'SendMessage' ){


    this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:false}) ;
    switch (action) {
      case 'All Calendars':
        this.menuOpen.set({...this.menuOpen(), menuOpenScheduling: false}) ;
        // this.formShow = true;
        //this.onItemClicked('Employees')
        this.formSelectedDash.set('Scheduling');
        //this.formSelectedDash = 'employees';
       // console.log('Create All Calendars form selected');
        //this.router.navigate(['employees','new']);
        break;
      case 'SelectCalendars':
        this.menuOpen.set({...this.menuOpen(), menuOpenScheduling: true}) ;
        this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:false}) ;
        //this.toggleMenu('SelectCalendars');
        //this.menuOpen.set({...this.menuOpen(),menuOpenSelectCalendars: !this.menuOpen().menuOpenSelectCalendars}) ;
        // this.menuCalendarOpen.set({...this.menuCalendarOpen(), menuOpenSelectCalendars:false}) ;
        //this.formSelectedDash.set('');
        //this.formSelectedDash.set('Select Calendars');

      // TODO next: handle edit and delete...
    }
  }

  onSelectPatients(action: 'Patients-search' | 'Add' | 'Send Message' ){
    this.menuOpen.set({...this.menuOpen(), menuOpenPatients: false}) ;
    // switch (action) {
    //   case 'Patients-search':
    //     // this.formShow = true;
    //     //this.onItemClicked('Employees')
    //     //this.formSelectedDash.set('Patients-search');
    //     //this.formSelectedDash = 'employees';
    //     //console.log('Create Patients-search form selected');
    //     //this.router.navigate(['employees','new']);
    //     break;
    //   // TODO next: handle edit and delete...
    // }
  }

  // navigate when a menu item is clicked
  onSelect(action: 'add' | 'edit' | 'delete'| 'Insurance') {
    this.menuOpen.set({...this.menuOpen(), menuOpenManagement: false}) ;
    //this.menuOpen = false;
    if(this.getAdminRole() != null && (this.getAdminRole() == "ADMIN" || this.getAdminRole() == "MANAGER")){
      console.log('Role  = '+this.getAdminRole());

      switch (action) {
        case 'add':
          // this.formShow = true;
          //this.onItemClicked('Employees')
          this.formSelectedDash.set('Employees');
          //this.formSelectedDash = 'employees';
          console.log('Create Employee form selected');
          //this.router.navigate(['employees','new']);
          break;
        case 'Insurance':
          //this.formSelectedDash.set('');
          this.formSelectedDash.set('Add Insurance');
          console.log('Add Insurance form selected here');
          console.log(this.formSelectedDash())
        // TODO next: handle edit and delete...
      }
    }

  }

  get userName() {
    // Assuming the token payload has "firstName" and "lastName"
    const token = this.authService.token;
    if (!token) return '';
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return `${payload.firstName} ${payload.lastName}`;
    } catch {
      return '';
    }
  }


  logout() {
    this.authService.logout().subscribe({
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
