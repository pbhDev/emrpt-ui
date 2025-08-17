import { Component } from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {RouterModule} from '@angular/router';
import {CommonModule} from '@angular/common';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {TokenInterceptor} from '../../../core/token.interceptor';

@Component({
  selector: 'app-scheduling',
  imports: [ReactiveFormsModule, RouterModule, CommonModule,],
  standalone: true,
  templateUrl: './scheduling.html',
  styleUrl: './scheduling.scss',
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]
})
export class Scheduling {



}
