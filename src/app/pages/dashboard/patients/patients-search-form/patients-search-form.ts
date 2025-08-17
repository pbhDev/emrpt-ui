import {Component, EventEmitter, Output, output} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {DatePipe, Location} from '@angular/common';
import {EmployeeService} from '../../../../core/employee.service';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {PatientDto, PatientService} from '../../../../core/patient.service';
import {map, Observable, of, switchMap} from 'rxjs';
import {catchError} from 'rxjs/operators';


interface Patient {
  firstName: string;
  lastName: string;
  dob: string;
  practitioner: string;
}

@Component({
  selector: 'app-search-patients-form',
  templateUrl: './patients-search-form.html',
  imports: [
    ReactiveFormsModule,
    FormsModule,
    DatePipe
  ],
  styleUrls: ['./patients-search-form.scss']
})
export class PatientsSearchForm {
  form!: FormGroup;
  errorMsg: string | null = null;
  results: any[] = [];
  private response: Observable<PatientDto[]> | undefined;



  constructor(
    private fb: FormBuilder,
    private service: EmployeeService,
    private patientSvc: PatientService,
    private router: Router,
    private location: Location,
    private http: HttpClient
  ) {}
  ngOnInit(){

    this.form = this.fb.group({
      firstName: [''],
      lastName: [''],
      dob: ['']
    });
  }

  onSearch() {
    // Clear previous results and errors
    this.errorMsg = null;
    this.results = [];

    const { firstName, lastName, dob } = this.form.value;

    // 1. Validate that at least one search field is filled
    if (!firstName && !lastName && !dob) {
      this.errorMsg = 'Please enter at least one search criterion.';
      return;
    }

    // 2. Call the service and subscribe to the result
    this.patientSvc.search(firstName, lastName, dob ).subscribe({
      next: (patients: PatientDto[]) => {
        // 3. Check if the service returned any patients
        if (patients && patients.length > 0) {
          this.results = patients;
          //console.log(this.results[0].dateOfBirth);
        } else {
          // Handle the "no results found" case
          this.errorMsg = 'No patients found matching your criteria.';
        }
      },
      error: (err) => {
        // 4. Handle any errors from the HTTP call
        console.error('Error during patient search:', err);
        this.errorMsg = 'An error occurred while searching. Please try again.';
      }
    });
  }

  onLetter(letter: string) {
    // Reset form
    this.form.patchValue({ lastName: letter, firstName: '', dob: '' });
    //Run the same onSearch() but with the lastName starting with the chosen letter.
    this.onSearch();
  }

  // Create an array containing all letters of the alphabet
  readonly letters: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  onCancel() {
    this.location.back();
  }


}
