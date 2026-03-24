export type PatientStatus = "stable" | "critical" | "recovering" | "discharged";

export type Vital = {
  label: string;
  value: string;
  unit: string;
  trend: "up" | "down" | "stable";
};

export type MedicalHistoryEntry = {
  date: string;
  description: string;
  doctor: string;
  type: "diagnosis" | "procedure" | "medication" | "lab";
};

export type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  email: string;
  phone: string;
  status: PatientStatus;
  condition: string;
  doctor: string;
  department: string;
  admissionDate: string;
  lastVisit: string;
  avatar: string | null;
  vitals: Vital[];
  medicalHistory: MedicalHistoryEntry[];
};
