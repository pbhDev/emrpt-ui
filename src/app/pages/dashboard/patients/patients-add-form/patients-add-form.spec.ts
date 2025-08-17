import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientsAddForm } from './patients-add-form';

describe('PatientsAddForm', () => {
  let component: PatientsAddForm;
  let fixture: ComponentFixture<PatientsAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientsAddForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientsAddForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
