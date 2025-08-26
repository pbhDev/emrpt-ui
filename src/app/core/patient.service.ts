import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {InsuranceDto} from './insurance.service';

export interface PatientDto {
  id?: string; // Optional, for when editing or receiving data back
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth?: string; // "YYYY-MM-DD" format
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  email?: string;
  phoneNumber?: string;
  insuranceId?: string;

  emergencyContactName?: string;
  emergencyContactPhone?: string;

  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;

  profilePhotoUrl?: string;
  notes?: string;
  preferredLanguage?: string;

  consentSigned?: boolean;
  status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

  // Add array of insurances only if you're supporting it at creation time
  insurances?: InsuranceDto[];
  insuranceID: string;

  //Primary Care Physician
  physicianJobTitle: string,
  physicianFirstName: string,
  physicianLastName: string
}

export interface PatientInsuranceDto {
  id?: string;
  // other fields if required by your backend
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  private base = '/api/auth/dashboard/patients';


  constructor(private http: HttpClient) {}

  create(patient: PatientDto): Observable<PatientDto> {
    return this.http.post<PatientDto>(this.base+'/new', patient);
  }

  getById(id: string): Observable<PatientDto> {
    return this.http.get<PatientDto>(`${this.base}/${id}`);
  }

  /**
   * Searches for patients by a combined name and/or date of birth.
   */
  // FIX: Updated method signature and params
  search(name: string | null, dob: string | null): Observable<PatientDto[]> {
    let params = new HttpParams();
    if (name) {
      params = params.set('name', name);
    }
    if (dob) {
      params = params.set('dob', dob);
    }

    return this.http.get<PatientDto[]>(`${this.base}/search`, { params });
  }

  // search(firstName: string, lastName: string, dob: string): Observable<PatientDto[]> {
  //   // If the search term is empty, return an empty array immediately
  //   if (!firstName.trim() && !lastName.trim() && !dob.trim()) {
  //     return of([]);
  //   }
  //
  //   const params = new HttpParams().set('firstName', firstName.trim())
  //     .set('lastName', lastName.trim()).set('dob', dob.trim());
  //   // const params = new HttpParams().set('name', name.trim())
  //   //   .set('dob', dob.trim());
  //
  //   return this.http.get<PatientDto[]>(`${this.base}/search`, { params });
  // }

  all(): Observable<PatientDto[]> {
    return this.http.get<PatientDto[]>(this.base);
  }

  update(id: string, patient: PatientDto): Observable<PatientDto> {
    return this.http.put<PatientDto>(`${this.base}/${id}`, patient);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
