import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientEditForm } from './patient-edit-form';

describe('PatientEditForm', () => {
  let component: PatientEditForm;
  let fixture: ComponentFixture<PatientEditForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientEditForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientEditForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
