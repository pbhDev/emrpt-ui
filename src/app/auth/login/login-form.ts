import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService} from '../../core/auth.service';
import { Router } from '@angular/router';
import {EmployeeDto} from '../../core/employee.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss'
})
export class LoginForm {
  username = '';
  password = '';
  error: string | null = null;

  // Use the non-null assertion operator (!) to tell TypeScript it will be initialized, but not here.
  loginForm!: FormGroup;

  // The constructor should only be used for dependency injection.
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  // ngOnInit is the correct lifecycle hook for initialization.
  ngOnInit(): void {
    this.loginForm! = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (!this.loginForm) {
      throw new Error('loginForm is not initialized!');
    }
    if (this.loginForm.invalid) {
      return;
    }
    const { username, password } = this.loginForm.value;
    //console.log(username, password);
    this.authService.login(username, password).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: err => {
        this.loginForm.setErrors({ invalidCredentials: err.status === 401 });
      }
    });
  }
}

