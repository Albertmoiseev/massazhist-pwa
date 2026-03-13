export interface MedicalHistory {
  conditions: string[];
  allergies: string[];
  medications: string[];
  painAreas: string[];
  notes: string;
}

export interface MassageRecommendation {
  id: string;
  sessionNumber: number;
  focus: string;
  techniques: string[];
  duration: number;
  pressure: "light" | "medium" | "firm";
  precautions: string[];
  notes: string;
  completed: boolean;
  date?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  medicalHistory: MedicalHistory;
  recommendations: MassageRecommendation[];
  lastVisit: string;
  nextVisit?: string;
}
