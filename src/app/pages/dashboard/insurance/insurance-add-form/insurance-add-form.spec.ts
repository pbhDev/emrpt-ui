import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsuranceAddForm } from './insurance-add-form';

describe('InsuranceAddForm', () => {
  let component: InsuranceAddForm;
  let fixture: ComponentFixture<InsuranceAddForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsuranceAddForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InsuranceAddForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
