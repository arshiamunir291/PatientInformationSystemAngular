import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientDetailForm } from './patient-detail-form';

describe('PatientDetailForm', () => {
  let component: PatientDetailForm;
  let fixture: ComponentFixture<PatientDetailForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatientDetailForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatientDetailForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
