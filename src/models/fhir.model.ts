
export interface Patient {
  resourceType: 'Patient';
  id: string;
  name: { given: string[]; family: string }[];
  gender: 'male' | 'female' | 'other' | 'unknown';
  birthDate: string;
}

export interface Observation {
  resourceType: 'Observation';
  id: string;
  status: 'final' | 'amended' | 'preliminary';
  code: {
    text: string;
  };
  subject: {
    reference: string; // "Patient/123"
  };
  effectiveDateTime: string;
  valueQuantity?: {
    value: number;
    unit: string;
  };
  valueString?: string;
  component?: {
    code: { text: string };
    valueQuantity: { value: number; unit: string };
  }[];
}

export interface AuditEvent {
  resourceType: 'AuditEvent';
  id: string;
  type: {
    display: string;
  };
  recorded: string;
  outcome: '0' | '4' | '8' | '12'; // 0=Success, 4=MinorFail, 8=SeriousFail, 12=MajorFail
  agent: {
    who: {
      display: string;
    };
    requestor: boolean;
  }[];
  entity: {
    what?: {
      reference: string;
    };
    description: string;
  }[];
}
