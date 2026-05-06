import { Routes } from '@angular/router';

export const PATIENT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./patients/pages/patient-list/patient-list')
        .then(m => m.PatientListComponent),
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./patients/pages/patient-create-form/patient-create-form')
        .then(m => m.PatientCreateForm),
  },
    {
    path: ':id/edit',
    loadComponent: () =>
      import('./patients/pages/patient-edit-form/patient-edit-form')
        .then(m => m.PatientEditForm),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./patients/pages/patient-detail-form/patient-detail-form')
        .then(m => m.PatientDetailForm),
  }
];