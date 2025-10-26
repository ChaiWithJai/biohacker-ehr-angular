import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from '../../services/api.service';
import { SpinnerComponent } from '../shared/spinner.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, SpinnerComponent],
})
export class DashboardComponent {
  private apiService = inject(ApiService);

  stats$ = combineLatest([
    this.apiService.getPatients(),
    this.apiService.getAllObservations(),
    this.apiService.getAuditEvents(),
  ]).pipe(
    map(([patients, observations, auditEvents]) => ({
      patientCount: patients.length,
      observationCount: observations.length,
      auditEventCount: auditEvents.length,
    }))
  );
}