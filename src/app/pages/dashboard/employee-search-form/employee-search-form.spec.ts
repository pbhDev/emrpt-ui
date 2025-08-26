import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeSearchForm } from './employee-search-form';

describe('EmployeeSearchForm', () => {
  let component: EmployeeSearchForm;
  let fixture: ComponentFixture<EmployeeSearchForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeSearchForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeSearchForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
