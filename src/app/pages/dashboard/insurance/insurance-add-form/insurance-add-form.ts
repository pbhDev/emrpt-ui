import {Component, EventEmitter, Output} from '@angular/core';
import {CommonModule,Location} from '@angular/common';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClient} from '@angular/common/http';
import {Router, RouterModule} from '@angular/router';
import {InsuranceDto, InsuranceService} from '../../../../core/insurance.service';
import {TokenInterceptor} from '../../../../core/token.interceptor';
import {Scheduling} from '../../scheduling/scheduling';

@Component({
  selector: 'app-insurance-add-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './insurance-add-form.html',
  styleUrl: './insurance-add-form.scss',
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: TokenInterceptor,
    multi: true
  }]
})
export class InsuranceAddForm {
  insuranceTypes = ['PRIVATE', 'MEDICARE', 'MEDICAID', 'WORKERS_COMP', 'OTHER'];
  form!: FormGroup;
  @Output() formSelectedAfterSubmit = new EventEmitter<string>();
  constructor(
    private fb: FormBuilder,
    private service: InsuranceService,
    private router: Router,
    private http: HttpClient,
    private location: Location
  ) {}
  // insurance = {
  //   name: '',
  //   planName: '',
  //   insuranceType: 'PRIVATE',
  //   payerId: '',
  //   authorizationRequired: false,
  //   claimsEmail: '',
  //   phoneNumber: '',
  //   faxNumber: '',
  //   website: '',
  //   addressLine1: '',
  //   addressLine2: '',
  //   city: '',
  //   state: '',
  //   zipCode: '',
  //   country: 'USA',
  //   notes: '',
  //   isActive: true
  // };

  ngOnInit() {
    // ← now fb is guaranteed to be injected
    this.form = this.fb.group({
      name: ['',Validators.required],
      planName: [''],
      insuranceType: 'PRIVATE',
      payerId: [''],
      authorizationRequired: false,
      claimsEmail: [''],
      phoneNumber: [''],
      faxNumber: [''],
      website: [''],
      addressLine1: [''],
      addressLine2: [''],
      city: [''],
      state: [''],
      zipCode: [''],
      country: 'USA',
      notes: [''],
      isActive: true,
      // insuranceTypes :['PRIVATE', 'MEDICARE', 'MEDICAID', 'WORKERS_COMP', 'OTHER']
    });
  }

  sendDataToMain(data:string){
    this.formSelectedAfterSubmit.emit(data);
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
    const dto = raw as InsuranceDto;
    console.log('Submit pressed');
    this.service.create(dto).subscribe({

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
}
