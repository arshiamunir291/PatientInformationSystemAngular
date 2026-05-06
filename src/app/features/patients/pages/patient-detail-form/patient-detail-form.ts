import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientDetail } from '../../../models/patient.model';
import { PatientService } from '../../../services/patient.service';

@Component({
  selector: 'app-patient-detail-form',
  imports: [MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule],
  templateUrl: './patient-detail-form.html',
  styleUrl: './patient-detail-form.css',
})
export class PatientDetailForm {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(PatientService);
  patient = signal<PatientDetail | null>(null);
  loading = signal<boolean>(false);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.loadPatient(+id);
  }

  loadPatient(id: number) {
    this.loading.set(true);
    this.service.getPatientById(id).subscribe({
      next: (res) => {
        this.patient.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  edit() {
    const id = this.route.snapshot.paramMap.get('id');
    this.router.navigate(['/patients', id, 'edit']);
  }

  back() {
    this.router.navigate(['/patients']);
  }
}
