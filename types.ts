export enum RiskLevel {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export enum Verdict {
  YES = 'YES',
  CAUTION = 'CAUTION',
  NOT_RECOMMENDED = 'NOT RECOMMENDED'
}

export interface UserTravelData {
  nationality: string;
  departureCity: string;
  destination: string;
  transitCountries: string;
  travelDateStart: string;
  travelDateEnd: string;
  budget: string;
  purpose: string;
}

export interface TravelAdvisoryResponse {
  summary: string;
  visa: {
    status: string;
    details: string[];
    transitRules: string;
  };
  risks: {
    level: RiskLevel;
    warnings: string[];
    scams: string[];
  };
  health: {
    vaccines: string[];
    insurance: string;
  };
  transit: {
    canLeaveAirport: boolean;
    baggageRules: string;
    guidance: string;
  };
  costs: {
    tips: string[];
    routing: string;
  };
  recommendation: {
    verdict: Verdict;
    reason: string;
  };
  checklist: string[];
}

export interface SavedAdvisory {
  id: string;
  timestamp: number;
  input: UserTravelData;
  report: TravelAdvisoryResponse;
}