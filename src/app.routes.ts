import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard.component').then(c => c.DashboardComponent), 
    title: 'Dashboard' 
  },
  { 
    path: 'patients', 
    loadComponent: () => import('./components/patients/patient-list/patient-list.component').then(c => c.PatientListComponent), 
    title: 'Patients' 
  },
  { 
    path: 'patients/:id', 
    loadComponent: () => import('./components/patients/patient-detail/patient-detail.component').then(c => c.PatientDetailComponent), 
    title: 'Patient Details' 
  },
  { 
    path: 'audit-log', 
    loadComponent: () => import('./components/audit-log/audit-log.component').then(c => c.AuditLogComponent), 
    title: 'Audit Log' 
  },
  { path: '**', redirectTo: 'dashboard' } 
];