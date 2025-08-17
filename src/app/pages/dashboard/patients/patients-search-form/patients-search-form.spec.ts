import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientsSearchForm } from './patients-search-form';

describe('PatientsSearchForm', () => {
  let component: PatientsSearchForm;
  let fixture: ComponentFixture<PatientsSearchForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientsSearchForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientsSearchForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
