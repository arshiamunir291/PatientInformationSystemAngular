import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth.guards';

export const routes: Routes = [
   {
    path: 'login',
    loadComponent: () => import('./auth/login/login/login').then(m => m.Login),
  },
  {
    path: 'patients',
    canActivate: [authGuard],
    loadChildren: () => import('./features/patient.routes').then(r => r.PATIENT_ROUTES),
  },
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: '**', redirectTo: 'login' }, 
];
