import { Component, Output, EventEmitter } from '@angular/core';
import {CommonModule, Location} from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
//import { createStandaloneToast } from '@angular-primitives/toast'; // optional for notifications
import { EmployeeService, EmployeeDto } from '../../../core/employee.service';
import {NonNullAssert} from '@angular/compiler';
import  {FormGroup} from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {TokenInterceptor} from '../../../core/token.interceptor';

@Component({
  selector: 'app-employee-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule,],
  templateUrl: './employee-create.html',
  styleUrls: ['./employee-create.scss'],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]
})
export class EmployeeCreate {
  form!: FormGroup;
  @Output() formSelectedAfterSubmit = new EventEmitter<string>();

  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private router: Router,
    private location: Location,
    private http: HttpClient
  ) {}
  formShow = true;
  ngOnInit() {
    // ← now fb is guaranteed to be injected
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      dateOfBirth: [''],
      gender: ['MALE', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required],
      email: [''],
      phone: [''],
      roleName: ['PHYSICAL_THERAPIST', Validators.required],
      isActive: [true]
    });
  }

  genders = ['MALE','FEMALE','OTHER'];
  roles = [
    'ADMIN','MANAGER','PHYSICAL_THERAPIST',
    'RECEPTIONIST','BILLING_STAFF','OTHER'
  ];

  sendDataToMain(data:string){
    this.formSelectedAfterSubmit.emit(data);
  }
  //TODO Create onCancel()
  onCancel(){
    this.form.reset();
    // this.sendDataToMain('');
    this.location.back();
  }
  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const dto = raw as EmployeeDto;
    // const dto: EmployeeDto = this.form.value;
    this.service.create(dto).subscribe({
      next: () => {
        this.form.reset();
        // this.sendDataToMain('Scheduling');
        this.location.back();
        // optionally show a toast
        //this.router.navigate(['/dashboard']);
        //this.formShow = false;
      },
      error: err => {
        console.error(err);
        // show error feedback on form if desired
      }
    });
  }
}
