// src/app/core/auth.service.ts

import { Injectable }         from '@angular/core';
import { HttpClient }         from '@angular/common/http';
import { Observable, throwError }         from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import {jwtDecode} from 'jwt-decode';


interface AuthResponse {
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenKey = 'jwt';

  constructor(private http: HttpClient) {}

  // login(username: string, password: string): Observable<AuthResponse> {
  //   const url = '/api/auth/login';
  //   //console.log(username, password);
  //   return this.http
  //     .post<AuthResponse>(url, { username, password })
  //     .pipe(
  //       tap(res => {
  //         console.log('Received JWT token:', res.token);
  //         localStorage.setItem(this.tokenKey, res.token);
  //       })
  //     );
  // }

  login(username: string, password: string): Observable<AuthResponse> {
    const url = '/api/auth/login';
    return this.http
      .post<AuthResponse>(url, { username, password })
      .pipe(
        tap(res => {
          const payload: any = jwtDecode(res.token);
          //console.log(payload.firstName, payload.lastName);
          //console.log('Received JWT token:', res.token);
          localStorage.setItem(this.tokenKey, res.token);
        }),
        catchError(err => {
          console.error('Login failed', err);
          // rethrow the error so components can handle it
          return throwError(() => err);
        })
      );
  }


  logout(): Observable<any> {
    localStorage.removeItem(this.tokenKey);
    return this.http.post('/api/auth/logout', {});
  }

  get token(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  get isLoggedIn(): boolean {
    return Boolean(this.token);
  }
}
