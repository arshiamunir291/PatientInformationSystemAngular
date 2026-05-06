import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientCreateForm } from './patient-create-form';

describe('PatientCreateForm', () => {
  let component: PatientCreateForm;
  let fixture: ComponentFixture<PatientCreateForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientCreateForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientCreateForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
