import { create } from "zustand";

type PatientPreferencesState = {
  view: "grid" | "list";
  search: string;
  statusFilter: string;
  setView: (view: "grid" | "list") => void;
  setSearch: (value: string) => void;
  setStatusFilter: (value: string) => void;
};

export const usePatientPreferencesStore = create<PatientPreferencesState>((set) => ({
  view: "grid",
  search: "",
  statusFilter: "all",
  setView: (view) => set({ view }),
  setSearch: (search) => set({ search }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
}));
