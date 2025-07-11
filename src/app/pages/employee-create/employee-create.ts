import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
//import { createStandaloneToast } from '@angular-primitives/toast'; // optional for notifications
import { EmployeeService, EmployeeDto } from '../../core/employee';
import {NonNullAssert} from '@angular/compiler';
import  {FormGroup} from '@angular/forms';

@Component({
  selector: 'app-employee-create',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule,],
  templateUrl: './employee-create.html',
  styleUrls: ['./employee-create.scss']
})
export class EmployeeCreate {
  form!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private router: Router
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
        // optionally show a toast
        // this.router.navigate(['/dashboard']);
        this.formShow = false;
      },
      error: err => {
        console.error(err);
        // show error feedback on form if desired
      }
    });
  }
}
