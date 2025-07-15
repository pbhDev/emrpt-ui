import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EmployeeDto {
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth?: string;
  gender?: 'MALE'|'FEMALE'|'OTHER';
  username: string;
  password?: string;
  email?: string;
  phone?: string;
  roleName: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private base = '/api/auth/dashboard/employees';


  constructor(private http: HttpClient) {}

  create(employee: EmployeeDto): Observable<EmployeeDto> {
    console.log("from employee service:" + this.base);
    return this.http.post<EmployeeDto>(this.base, employee);
  }
}

