import { create } from "zustand";
import {
  billingServices,
  initialAppointments,
  initialDoctors,
  initialLabTests,
  initialMedicines,
  initialPatients,
} from "../utils/mockData";

export const useHmsStore = create((set) => ({
  theme: localStorage.getItem("hms-theme") || "light",
  patients: initialPatients,
  doctors: initialDoctors,
  appointments: initialAppointments,
  medicines: initialMedicines,
  labTests: initialLabTests,
  invoices: [],
  services: billingServices,
  setTheme: (theme) => {
    localStorage.setItem("hms-theme", theme);
    set({ theme });
  },
  addPatient: (patient) =>
    set((state) => ({
      patients: [{ id: `P-${1000 + state.patients.length + 1}`, ...patient }, ...state.patients],
    })),
  updatePatient: (id, payload) =>
    set((state) => ({
      patients: state.patients.map((patient) => (patient.id === id ? { ...patient, ...payload } : patient)),
    })),
  addDoctor: (doctor) =>
    set((state) => ({
      doctors: [{ id: `D-${20 + state.doctors.length + 1}`, ...doctor }, ...state.doctors],
    })),
  addAppointment: (appointment) =>
    set((state) => ({
      appointments: [{ id: `A-${300 + state.appointments.length + 1}`, ...appointment }, ...state.appointments],
    })),
  addMedicine: (medicine) =>
    set((state) => ({
      medicines: [{ id: `M-${state.medicines.length + 1}`, ...medicine }, ...state.medicines],
    })),
  saveInvoice: (invoice) =>
    set((state) => ({
      invoices: [{ id: `INV-${2000 + state.invoices.length + 1}`, ...invoice }, ...state.invoices],
    })),
}));
