
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { ApiService } from '../../../services/api.service';
import { GeminiService } from '../../../services/gemini.service';
import { Patient, Observation } from '../../../models/fhir.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { SpinnerComponent } from '../../shared/spinner.component';

@Component({
  selector: 'app-patient-detail',
  templateUrl: './patient-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, SpinnerComponent],
})
export class PatientDetailComponent {
  private route = inject(ActivatedRoute);
  private apiService = inject(ApiService);
  private geminiService = inject(GeminiService);

  patientId = toSignal(this.route.params.pipe(switchMap(params => params['id'])), { initialValue: null });
  
  patient = toSignal<Patient | undefined>(
    this.route.params.pipe(switchMap(params => this.apiService.getPatientById(params['id'])))
  );
  
  observations = toSignal<Observation[]>(
    this.route.params.pipe(switchMap(params => this.apiService.getObservationsForPatient(params['id']))), 
    { initialValue: [] }
  );

  summaryState = signal<{ loading: boolean; data: string | null; error: string | null; }>({
    loading: false,
    data: null,
    error: null,
  });

  generateSummary() {
    const currentObservations = this.observations();
    if (!currentObservations || currentObservations.length === 0) return;
    
    this.summaryState.set({ loading: true, data: null, error: null });
    
    this.geminiService.generateHealthSummary(currentObservations)
      .then(summary => {
        this.summaryState.set({ loading: false, data: summary, error: null });
      })
      .catch(error => {
        this.summaryState.set({ loading: false, data: null, error: error.message });
      });
  }

  getObservationValue(obs: Observation): string {
    if (obs.valueQuantity) {
      return `${obs.valueQuantity.value} ${obs.valueQuantity.unit}`;
    }
    if (obs.component && obs.component.length > 0) {
      return obs.component
        .map(c => `${c.code.text}: ${c.valueQuantity.value} ${c.valueQuantity.unit}`)
        .join(', ');
    }
    return obs.valueString || 'N/A';
  }
}
