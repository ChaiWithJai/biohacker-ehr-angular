
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api.service';
import { AuditEvent } from '../../../models/fhir.model';
import { Observable } from 'rxjs';
import { SpinnerComponent } from '../../shared/spinner.component';

@Component({
  selector: 'app-audit-log',
  templateUrl: './audit-log.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, SpinnerComponent],
})
export class AuditLogComponent {
  private apiService = inject(ApiService);
  auditEvents$: Observable<AuditEvent[]> = this.apiService.getAuditEvents();
}
