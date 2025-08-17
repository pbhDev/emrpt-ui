import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {PatientDto} from './patient.service';

export interface InsuranceDto {
  id: string;
  name: string;
  planName?: string;
  insuranceType: string;
  payerId?: string;
  authorizationRequired?: boolean;
  isActive: boolean;
  claimsEmail?: string;
  phoneNumber?: string;
  faxNumber?: string;
  website?: string;


}

@Injectable({ providedIn: 'root' })
export class InsuranceService {
  private base = '/api/auth/dashboard/insurance';


  constructor(private http: HttpClient) {}

  create(insurance: InsuranceDto): Observable<InsuranceDto> {
    // console.log("from Insurance service:" + this.base);
    return this.http.post<InsuranceDto>(`${this.base}/new`, insurance);
  }

  // search(params: { name?: string; }): Observable<InsuranceDto[]> {
  //   console.log("from Insurance service: " + params.name);
  //   return this.http.get<InsuranceDto[]>(`${this.base}/search`, { params });
  // }

  search(name: string): Observable<InsuranceDto[]> {
    // If the search term is empty, return an empty array immediately
    if (!name.trim()) {
      return of([]);
    }
    const params = new HttpParams().set('name', name);
    return this.http.get<InsuranceDto[]>(`${this.base}/search`, { params });
  }

  all(): Observable<InsuranceDto[]> {
    return this.http.get<InsuranceDto[]>(`${this.base}/all`);
  }
}
