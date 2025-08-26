import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {PatientDto} from './patient.service';

export interface EmployeeDto {
  id: string;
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

// interface for a Spring Page<T> response
export interface Page<T> {
  content: T[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    offset: number;
    paged: boolean;
    unpaged: boolean;
  };
  totalPages: number;
  totalElements: number;
  last: boolean;
  first: boolean;
  sort: {
    sorted: boolean;
    unsorted: boolean;
    empty: boolean;
  };
  numberOfElements: number;
  size: number;
  number: number;
  empty: boolean;
}



@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private base = '/api/auth/dashboard';


  constructor(private http: HttpClient) {}

  create(employee: EmployeeDto): Observable<EmployeeDto> {
    console.log("from employee service:" + this.base);
    return this.http.post<EmployeeDto>(`${this.base}/employees`, employee);

  }
  search(firstName: string, lastName: string, roleName: string): Observable<EmployeeDto[]> {
    // If the search term is empty, return an empty array immediately
    if (!firstName.trim() && !lastName.trim() && !roleName.trim()) {
      return of([]);
    }

    const params = new HttpParams().set('firstName', firstName.trim())
      .set('lastName', lastName.trim()).set('dob', roleName.trim());
    // const params = new HttpParams().set('name', name.trim())
    //   .set('dob', dob.trim());

    return this.http.get<EmployeeDto[]>(`${this.base}/search`, { params });
  }

  searchByName(name: string | null, dob: string | null): Observable<EmployeeDto[]> {
    let params = new HttpParams();
    if (name) {
      params = params.set('name', name);
    }
    if (dob) {
      params = params.set('dob', dob);
    }

    return this.http.get<EmployeeDto[]>(`${this.base}/search-by-name`, { params });
  }

  // getAllEmployees(): Observable<EmployeeDto[]> {
  //   return this.http.get<EmployeeDto[]>(`${this.base}/all-employees`);
  //
  // }

  getAllEmployees(
    page: number = 0,
    size: number = 5,
    sort: string = 'lastName,desc'
  ): Observable<Page<EmployeeDto>> {
    // build query params
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', sort);

    // perform GET with params
    return this.http.get<Page<EmployeeDto>>(`${this.base}/all-employees`, { params });
  }
  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/employees/${id}`);

  }
}

