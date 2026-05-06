import { Component, inject, signal, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PatientService } from '../../../services/patient.service';
import { PatientList } from '../../../models/patient.model';
import { AuthStore } from '../../../../auth/services/auth.store';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './patient-list.html',
  styleUrls: ['./patient-list.css']
})
export class PatientListComponent implements OnInit {

  private service = inject(PatientService);
  private router = inject(Router);
  private authStore = inject(AuthStore);
  patients = signal<PatientList[]>([]);
  loading = signal(false);
  displayedColumns: string[] = ['name', 'actions'];

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients() {
    this.loading.set(true);

    this.service.getPatients().subscribe({
      next: (res) => {
        this.patients.set(res);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  viewPatient(id: number) {
    this.router.navigate(['/patients', id]);
  }

  editPatient(id: number) {
    this.router.navigate(['/patients', id, 'edit']);
  }

  addPatient() {
    this.router.navigate(['/patients/new']);
  }

  deletePatient(id: number) {
    if (!confirm('Are you sure you want to delete this patient?')) return;
    this.loading.set(true);
    this.service.deletePatient(id).subscribe({
      next: () => {
        this.loadPatients();
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        alert('Delete failed');
      }
    });
  }
  logout() {
    this.authStore.clearSession();
    this.router.navigate(['/login']);
  }
}