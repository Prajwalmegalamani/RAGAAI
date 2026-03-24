import { api } from "@/lib/axios";
import type { Patient } from "@/types/patient";

export const patientsService = {
  async getPatients(): Promise<Patient[]> {
    const res = await api.get("/patients");
    return res.data.data;
  },

  async getPatientById(id: string): Promise<Patient> {
    const res = await api.get(`/patients/${id}`);
    return res.data.data;
  },
};
