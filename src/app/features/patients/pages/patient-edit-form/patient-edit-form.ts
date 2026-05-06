import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientDetail, UpdatePatient } from '../../../models/patient.model';
import { PatientService } from '../../../services/patient.service';

@Component({
  selector: 'app-patient-edit-form',
  imports: [ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatProgressSpinnerModule],
  templateUrl: './patient-edit-form.html',
  styleUrl: './patient-edit-form.css',
})
export class PatientEditForm {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(PatientService);
  loading = signal(false);
  patientId = signal<number | null>(null);

  form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    city: [''],
    phoneNumber: [''],
    dateOfBirth: ['']
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.patientId.set(+id);
    this.loadPatient(+id);
  }

  loadPatient(id: number) {
    this.loading.set(true);

    this.service.getPatientById(id).subscribe({
      next: (res: PatientDetail) => {
        const [firstName, lastName] = res.fullName.split(' ');
        this.form.patchValue({
          firstName: firstName || '',
          lastName: lastName || '',
          email: res.email,
          city: res.city,
          phoneNumber: res.phoneNumber,
          dateOfBirth: res.dateOfBirth
        });
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  save() {
    if (this.form.invalid) return;

    this.loading.set(true);

    const value = this.form.getRawValue();
    const payload: UpdatePatient = {
      ...value,
      dateOfBirth: value.dateOfBirth
        ? new Date(value.dateOfBirth).toISOString().split('T')[0]
        : ''
    };

    this.service.updatePatient(this.patientId()!, payload).subscribe({
      next: () => {
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  back() {
    this.router.navigate(['/patients']);
  }
}
