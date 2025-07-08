
// src/main.ts (or wherever you put your appConfig)
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
  importProvidersFrom
} from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  HttpClientModule,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { routes } from './app.routes';
import { TokenInterceptor } from './core/token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),

    provideRouter(routes),

    importProvidersFrom(
      HttpClientModule,
      FormsModule,
      ReactiveFormsModule
    ),

    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptor,
      multi: true
    }
  ]
};


// // src/app/core/token.interceptor.ts
// import { Injectable } from '@angular/core';
// import {
//   HttpInterceptor,
//   HttpRequest,
//   HttpHandler,
// } from '@angular/common/http';
//
// @Injectable()
// export class TokenInterceptor implements HttpInterceptor {
//   intercept(req: HttpRequest<any>, next: HttpHandler) {
//     const token = localStorage.getItem('jwt');
//     if (!token) {
//       return next.handle(req);
//     }
//     // clone the request and set the new header in one step.
//     const authReq = req.clone({
//       setHeaders: {
//         Authorization: `Bearer ${token}`,
//       },
//     });
//     return next.handle(authReq);
//   }
// }



// import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, importProvidersFrom } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
//
// import { routes } from './app.routes';
// import { TokenInterceptor } from './core/token.interceptor';
//
// export const appConfig: ApplicationConfig = {
//   providers: [
//     // preserve error handling & change‐detection setup
//     provideBrowserGlobalErrorListeners(),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//
//     // set up routing
//     provideRouter(routes),
//
//     // bring in HttpClient and Forms across your standalone components
//     importProvidersFrom(HttpClientModule, FormsModule, ReactiveFormsModule),
//
//     // register your JWT interceptor
//     {
//       provide: HTTP_INTERCEPTORS,
//       useClass: TokenInterceptor,
//       multi: true
//     }
//   ]
// };



// import { ApplicationConfig } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { provideZoneChangeDetection } from '@angular/core';
//
// import { routes } from './app.routes';
// import { TokenInterceptor } from './core/token.interceptor';
// import { provideBrowserGlobalErrorListeners } from './core/error-handling'; // Assuming a path
//
// export const appConfig: ApplicationConfig = {
//   providers: [
//     // // preserve error handling & change‐detection setup
//     // provideBrowserGlobalErrorListeners(),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//
//     // set up routing
//     provideRouter(routes),
//
//     // bring in Forms functionality
//     // importProvidersFrom(FormsModule, ReactiveFormsModule),
//
//     // provide HttpClient with your interceptor
//     provideHttpClient(withInterceptors([TokenInterceptor]))
//   ]
// };
//
// }

//
//
//
// // import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
// // import { provideRouter } from '@angular/router';
// //
// // import { routes } from './app.routes';
// //
// // export const appConfig: ApplicationConfig = {
// //   providers: [
// //     provideBrowserGlobalErrorListeners(),
// //     provideZoneChangeDetection({ eventCoalescing: true }),
// //     provideRouter(routes)
// //   ]
// // };
