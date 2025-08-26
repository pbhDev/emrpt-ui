
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePipe, Location, CommonModule } from '@angular/common';
// import { PatientDto, PatientService } from '../../../core/patient.service';
import { debounceTime, distinctUntilChanged, map, Observable, of, switchMap, tap } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {EmployeeDto, EmployeeService} from '../../../core/employee.service';

@Component({
  selector: 'app-search-employee-form',
  imports: [CommonModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './employee-search-form.html',
  styleUrls: ['./employee-search-form.scss']
})
export class EmployeeSearchForm implements OnInit {
  form!: FormGroup;
  errorMsg: string | null = null;
  successMsg: string | null = null;
  results$!: Observable<EmployeeDto[]>;

  constructor(
    private fb: FormBuilder,
    private employeeSvc: EmployeeService,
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
        return this.employeeSvc.searchByName(name, dob).pipe(
          tap(employees => {
            if (employees.length === 0) {
              this.errorMsg = 'No employee found matching your criteria.';
            }
          }),
          catchError(err => {
            console.error('Error during employee search:', err);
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

  onDelete(id: string) {
    // 1. Add a confirmation dialog for better UX
    if (!confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
      return;
    }

    this.employeeSvc.delete(id).subscribe({
      next: () => {
        // 2. On success, update the results$ stream to remove the item
        this.results$ = this.results$.pipe(
          map(employees => employees.filter(e => e.id !== id))
        );
        this.successMsg = `Employee ${id} deleted successfully.`;
        console.log(`Employee ${id} deleted successfully.`);
      },
      error: (err) => {
        // 3. Handle errors and provide feedback
        console.error('Error deleting employee:', err);
        this.errorMsg = 'Failed to delete employee. They may be linked to other records.';
      }
    });
  }
}

