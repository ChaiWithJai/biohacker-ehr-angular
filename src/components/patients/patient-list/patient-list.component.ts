
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api.service';
import { Patient } from '../../../models/fhir.model';
import { Observable } from 'rxjs';
import { SpinnerComponent } from '../../shared/spinner.component';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, SpinnerComponent],
})
export class PatientListComponent {
  private apiService = inject(ApiService);
  patients$: Observable<Patient[]> = this.apiService.getPatients();
}
