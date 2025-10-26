import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Patient, Observation, AuditEvent } from '../models/fhir.model';

const PATIENTS: Patient[] = [
  { resourceType: 'Patient', id: '101', name: [{ given: ['Nina'], family: 'Velez' }], gender: 'female', birthDate: '1988-03-15' },
  { resourceType: 'Patient', id: '102', name: [{ given: ['James'], family: 'Rodriguez' }], gender: 'male', birthDate: '1992-07-21' },
  { resourceType: 'Patient', id: '103', name: [{ given: ['Anika'], family: 'Patel' }], gender: 'female', birthDate: '1975-11-02' },
];

const OBSERVATIONS: Observation[] = [
  // Nina's Observations
  { resourceType: 'Observation', id: 'obs-001', status: 'final', code: { text: 'Heart rate' }, subject: { reference: 'Patient/101' }, effectiveDateTime: '2023-10-27T08:00:00Z', valueQuantity: { value: 68, unit: 'bpm' } },
  { resourceType: 'Observation', id: 'obs-002', status: 'final', code: { text: 'Heart rate variability (HRV)' }, subject: { reference: 'Patient/101' }, effectiveDateTime: '2023-10-27T08:00:00Z', valueQuantity: { value: 45, unit: 'ms' } },
  { resourceType: 'Observation', id: 'obs-003', status: 'final', code: { text: 'Sleep' }, subject: { reference: 'Patient/101' }, effectiveDateTime: '2023-10-26T22:00:00Z', component: [{ code: { text: 'Total Sleep' }, valueQuantity: { value: 7.5, unit: 'h' } }, { code: { text: 'REM Sleep' }, valueQuantity: { value: 1.5, unit: 'h' } }] },
  // James's Observations
  { resourceType: 'Observation', id: 'obs-004', status: 'final', code: { text: 'Blood pressure' }, subject: { reference: 'Patient/102' }, effectiveDateTime: '2023-10-25T14:30:00Z', component: [{ code: { text: 'Systolic' }, valueQuantity: { value: 122, unit: 'mmHg' } }, { code: { text: 'Diastolic' }, valueQuantity: { value: 81, unit: 'mmHg' } }] },
];

const AUDIT_EVENTS: AuditEvent[] = [
  { resourceType: 'AuditEvent', id: 'audit-1', type: { display: 'Patient Record Read' }, recorded: '2023-10-27T10:05:00Z', outcome: '0', agent: [{ who: { display: 'admin@violet.health' }, requestor: true }], entity: [{ what: { reference: 'Patient/101' }, description: 'Viewed patient details' }] },
  { resourceType: 'AuditEvent', id: 'audit-2', type: { display: 'Observation Search' }, recorded: '2023-10-27T10:04:30Z', outcome: '0', agent: [{ who: { display: 'admin@violet.health' }, requestor: true }], entity: [{ description: 'Searched observations for Patient/101' }] },
  { resourceType: 'AuditEvent', id: 'audit-3', type: { display: 'Login' }, recorded: '2023-10-27T09:00:15Z', outcome: '0', agent: [{ who: { display: 'admin@violet.health' }, requestor: true }], entity: [{ description: 'User authenticated successfully' }] },
];

@Injectable({ providedIn: 'root' })
export class ApiService {
  getPatients() {
    return of(PATIENTS).pipe(delay(500));
  }

  getPatientById(id: string) {
    const patient = PATIENTS.find(p => p.id === id);
    return of(patient).pipe(delay(500));
  }

  getObservationsForPatient(patientId: string) {
    const observations = OBSERVATIONS.filter(o => o.subject.reference === `Patient/${patientId}`);
    return of(observations).pipe(delay(800));
  }
  
  getAllObservations() {
    return of(OBSERVATIONS).pipe(delay(200));
  }

  getAuditEvents() {
    return of(AUDIT_EVENTS).pipe(delay(600));
  }
}