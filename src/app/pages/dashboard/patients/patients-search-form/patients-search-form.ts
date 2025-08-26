
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePipe, Location, CommonModule } from '@angular/common';
import { PatientDto, PatientService } from '../../../../core/patient.service';
import { debounceTime, distinctUntilChanged, map, Observable, of, switchMap, tap } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-search-patients-form',
  imports: [CommonModule, ReactiveFormsModule, DatePipe],
  standalone: true,
  templateUrl: './patients-search-form.html',
  styleUrls: ['./patients-search-form.scss']
})
export class PatientsSearchForm implements OnInit {
  form!: FormGroup;
  errorMsg: string | null = null;
  results$!: Observable<PatientDto[]>;

  constructor(
    private fb: FormBuilder,
    private patientSvc: PatientService,
    private location: Location
  ) {}

  ngOnInit() {
    // FIX: Updated the form to use a single 'name' control
    this.form = this.fb.group({
      name: [''],
      dob: ['']
    });

    this.results$ = this.form.valueChanges.pipe(
      debounceTime(350),
      distinctUntilChanged((prev, curr) => JSON.stringify(prev) === JSON.stringify(curr)),
      tap(() => this.errorMsg = null),
      switchMap(formValue => {
        // FIX: Destructure 'name' from the form value
        const { name, dob } = formValue;

        if (!name && !dob) {
          return of([]);
        }

        // FIX: Call the service with the new 'name' parameter
        return this.patientSvc.search(name, dob).pipe(
          tap(patients => {
            if (patients.length === 0) {
              this.errorMsg = 'No patients found matching your criteria.';
            }
          }),
          catchError(err => {
            console.error('Error during patient search:', err);
            this.errorMsg = 'An error occurred while searching. Please try again.';
            return of([]);
          })
        );
      })
    );
  }

  readonly lettersAlphabetic: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  onLetter(letter: string) {
    if (letter === 'All') {
      // FIX: Use the 'name' field for the wildcard search
      this.form.patchValue({ name: '*', dob: '' });
    } else {
      // FIX: Patch the 'name' field to search by the first letter
      this.form.patchValue({ name: letter, dob: '' });
    }
  }

  onCancel() {
    this.location.back();
  }
}



// import {Component, EventEmitter, Output, output} from '@angular/core';
// import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
// import {DatePipe, Location} from '@angular/common';
// import {EmployeeService} from '../../../../core/employee.service';
// import {Router} from '@angular/router';
// import {HttpClient} from '@angular/common/http';
// import {PatientDto, PatientService} from '../../../../core/patient.service';
// import {debounceTime, distinctUntilChanged, map, Observable, of, switchMap} from 'rxjs';
// import {catchError} from 'rxjs/operators';
// import {InsuranceDto} from '../../../../core/insurance.service';
//
//
// interface Patient {
//   firstName: string;
//   lastName: string;
//   dob: string;
//   practitioner: string;
// }
//
// @Component({
//   selector: 'app-search-patients-form',
//   templateUrl: './patients-search-form.html',
//   imports: [
//     ReactiveFormsModule,
//     FormsModule,
//     DatePipe
//   ],
//   styleUrls: ['./patients-search-form.scss']
// })
// export class PatientsSearchForm {
//   form!: FormGroup;
//   errorMsg: string | null = null;
//   results: any[] = [];
//   private response: Observable<PatientDto[]> | undefined;
//
//   // properties for the search functionality
//   patientSearchCtrl = new FormControl('');
//   filteredPatients$!: Observable<PatientDto[]>;
//
//
//
//   constructor(
//     private fb: FormBuilder,
//     private service: EmployeeService,
//     private patientSvc: PatientService,
//     private router: Router,
//     private location: Location,
//     private http: HttpClient
//   ) {}
//   ngOnInit(){
//
//     this.form = this.fb.group({
//       firstName: [''],
//       lastName: [''],
//       dob: ['']
//     });
//
//     // This new block sets up the reactive search
//     this.filteredPatients$ = this.patientSearchCtrl.valueChanges.pipe(
//       debounceTime(300), // Wait for 300ms after the user stops typing
//       distinctUntilChanged(), // Only search if the text has changed
//       switchMap(term => { // Call the search service
//
//         return this.patientSvc.search(this.form.value.firstName, this.form.value.lastName, this.form.value.dob ).pipe(
//           catchError(() => of([])) // On error, return an empty array
//         );
//       }),
//       // // ADD THIS MAP OPERATOR
//       map(response => Array.isArray(response) ? (this.results =response ): [])
//     );
//   }
//
//
//
//
//   onSearch() {
//     // Clear previous results and errors
//     this.errorMsg = null;
//     this.results = [];
//
//     const { firstName, lastName, dob } = this.form.value;
//
//     // 1. Validate that at least one search field is filled
//     if (!firstName && !lastName && !dob) {
//       this.errorMsg = 'Please enter at least one search criterion.';
//       return;
//     }
//
//     // 2. Call the service and subscribe to the result
//     this.patientSvc.search(firstName, lastName, dob ).subscribe({
//       next: (patients: PatientDto[]) => {
//         // 3. Check if the service returned any patients
//         if (patients && patients.length > 0) {
//           this.results = patients;
//           //console.log(this.results[0].dateOfBirth);
//         } else {
//           // Handle the "no results found" case
//           this.errorMsg = 'No patients found matching your criteria.';
//         }
//       },
//       error: (err) => {
//         // 4. Handle any errors from the HTTP call
//         console.error('Error during patient search:', err);
//         this.errorMsg = 'An error occurred while searching. Please try again.';
//       }
//     });
//   }
//
//   onLetter(letter: string) {
//     // Reset form
//     this.form.patchValue({ lastName: letter, firstName: '', dob: '' });
//     //Run the same onSearch() but with the lastName starting with the chosen letter.
//     this.onSearch();
//   }
//
//   // Create an array containing all letters of the alphabet
//   readonly letters: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
//
//   onCancel() {
//     this.location.back();
//   }
//
//
// }
