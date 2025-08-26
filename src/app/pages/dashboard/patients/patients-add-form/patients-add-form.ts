import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {CommonModule,Location} from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {Router, RouterModule} from '@angular/router';
import {InsuranceDto, InsuranceService} from '../../../../core/insurance.service';
import {TokenInterceptor} from '../../../../core/token.interceptor';
import {PatientDto, PatientService} from '../../../../core/patient.service';
import {debounceTime, distinctUntilChanged, map, Observable, of, switchMap} from 'rxjs';
import {catchError} from 'rxjs/operators';
import { bootstrapPatients } from './patientsDataBootStrap';

@Component({
  selector: 'app-patient-add-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './patients-add-form.html',
  styleUrl: './patients-add-form.scss',
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]
})
export class PatientsAddForm implements OnInit {
  insurances: InsuranceDto[] = [];
  form!: FormGroup;
 // @Output() formSelectedAfterSubmit = new EventEmitter<string>();
  // properties for the search functionality
  insuranceSearchCtrl = new FormControl('');
  filteredInsurances$!: Observable<InsuranceDto[]>;
  constructor(
    private fb: FormBuilder,
    private patientSvc: PatientService,
    private insuranceSvc: InsuranceService,
    private router: Router,
    private http: HttpClient,
    private location: Location
  ) {}


  ngOnInit() {
    // ← now fb is guaranteed to be injected
    this.form = this.fb.group({
        // Main patient details
        firstName: ['', Validators.required],
        middleName: [''],
        lastName: ['', Validators.required],
        dateOfBirth: [null],
        gender: [null],

        // Contact information
        email: ['', Validators.email],
        phoneNumber: [''],

        // Emergency contact
        emergencyContactName: [''],
        emergencyContactPhone: [''],

        // Address fields
        addressLine1: [''],
        addressLine2: [''],
        city: [''],
        state: [''],
        zipCode: [''],
        country: [''],

        // Administrative and other details
        status: ['ACTIVE', Validators.required],
        preferredLanguage: [''],
        notes: [''],
        consentSigned: [false],
        profilePhotoUrl: [''],
        insuranceID:[''],

        // An array to hold patient insurances.
        insurances: this.fb.array([]), //Dropdown will only show name and insuranceType from the DTO

       //Primary Care Physician
         physicianJobTitle: [''],
         physicianFirstName: [''],
         physicianLastName: ['']

    });

    // This new block sets up the reactive search
    this.filteredInsurances$ = this.insuranceSearchCtrl.valueChanges.pipe(
      debounceTime(300), // Wait for 300ms after the user stops typing
      distinctUntilChanged(), // Only search if the text has changed
      switchMap(term => { // Call the search service
        return this.insuranceSvc.search(term || '').pipe(
          catchError(() => of([])) // On error, return an empty array
        );
      }),
      // ADD THIS MAP OPERATOR
      map(response => Array.isArray(response) ? response : [])
    );


    console.log(this.insurances);
  }

  // This method is called when a user clicks a search result
  selectInsurance(insurance: InsuranceDto) {
    this.form.value.insuranceID = insurance.id;
    //console.log(this.form.value.insuranceID);

    // This logic is similar to the old 'addInsurance' method
    const insuranceGroup = this.fb.group({
      id: [insurance.id],
      name: [insurance.name],
      insuranceType: [insurance.insuranceType]
    });
    this.insurancesFormArray.push(insuranceGroup);

    // Clear the search box after selection
    this.insuranceSearchCtrl.setValue('');
  }



  // Add this getter for easier access to the FormArray in the template
  get insurancesFormArray() {
    return this.form.get('insurances') as FormArray;
  }

   // This method removes an insurance from the FormArray by its index
  removeInsurance(index: number): void {
    this.insurancesFormArray.removeAt(index);
  }

  onCancel(){
    this.form.reset();
    this.location.back();
    // this.sendDataToMain('Scheduling');
    // this.formSelectedAfterSubmit.emit("Scheduling");
  }

  onSubmit() {
    console.log('Submit pressed');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      console.log('Invalid form submitted');
      return;
    }
    const raw = this.form.getRawValue();
    const dto = raw as PatientDto;
    console.log('Submit pressed');
    this.patientSvc.create(dto).subscribe({

      next: () => {
        this.form.reset();
        // this.sendDataToMain('Scheduling');
        this.location.back();
      },
      error: err => {
        console.error(err);
        // show error feedback on form if desired
      }
    });
  }


  /**
   * A helper method to populate the database with 20 mock patients.
   * This should be triggered by a temporary button in the UI.
   * Once used, the button and this method call can be commented out or removed.
   */
  runBootstrap() {
    bootstrapPatients(this.patientSvc).subscribe({
      next: (createdPatients) => {
        console.log(`Successfully created ${createdPatients.length} patients!`);
        alert(`Successfully created ${createdPatients.length} patients!`);
        // Navigate back to the previous page after success
        this.location.back();
      },
      error: (err) => {
        console.error('An error occurred during patient bootstrapping:', err);
        alert('An error occurred during patient bootstrapping. Check the console for details.');
      }
    });
  }


}
