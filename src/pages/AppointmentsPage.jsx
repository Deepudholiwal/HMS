import { useMemo, useState } from "react";
import { CalendarRange, List, Plus } from "lucide-react";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";

const appointmentForm = { patient: "", doctor: "", date: "", time: "", status: "Pending", notes: "" };

export default function AppointmentsPage() {
  const appointments = useHmsStore((state) => state.appointments);
  const patients = useHmsStore((state) => state.patients);
  const doctors = useHmsStore((state) => state.doctors);
  const addAppointment = useHmsStore((state) => state.addAppointment);
  const [view, setView] = useState("list");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(appointmentForm);
  const [errors, setErrors] = useState({});

  const calendarGroups = useMemo(() => {
    const groups = {};
    appointments.forEach((appointment) => {
      groups[appointment.date] = [...(groups[appointment.date] || []), appointment];
    });
    return groups;
  }, [appointments]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    ["patient", "doctor", "date", "time"].forEach((key) => {
      if (!form[key]) nextErrors[key] = "This field is required.";
    });
    if (Object.keys(nextErrors).length) return setErrors(nextErrors);
    addAppointment(form);
    setForm(appointmentForm);
    setErrors({});
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        description="Manage schedules with quick switches between calendar and list view."
        action={
          <button onClick={() => setOpen(true)} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white sm:w-auto">
            <Plus size={18} />
            Book Appointment
          </button>
        }
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <button onClick={() => setView("calendar")} className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium sm:w-auto ${view === "calendar" ? "bg-primary-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
          <CalendarRange size={18} />
          Calendar
        </button>
        <button onClick={() => setView("list")} className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium sm:w-auto ${view === "list" ? "bg-primary-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
          <List size={18} />
          List
        </button>
      </div>
      {view === "list" ? (
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <DataTable
            columns={[
              { key: "patient", label: "Patient Name" },
              { key: "doctor", label: "Doctor" },
              { key: "date", label: "Date" },
              { key: "time", label: "Time" },
              { key: "status", label: "Status", type: "status" },
            ]}
            rows={appointments}
            emptyTitle="No appointments yet"
            emptyDescription="Create a new appointment to populate the schedule."
          />
        </section>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Object.entries(calendarGroups).map(([date, items]) => (
            <div key={date} className="glass-card rounded-[28px] p-4 sm:p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-300">{date}</p>
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                    <p className="font-semibold">{item.patient}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-300">{item.doctor}</p>
                    <p className="mt-2 text-sm">{item.time}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
      <Modal open={open} title="Book Appointment" onClose={() => setOpen(false)}>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Patient" as="select" error={errors.patient} value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })}>
            <option value="">Select patient</option>
            {patients.map((patient) => <option key={patient.id}>{patient.name}</option>)}
          </FormField>
          <FormField label="Doctor" as="select" error={errors.doctor} value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })}>
            <option value="">Select doctor</option>
            {doctors.map((doctor) => <option key={doctor.id}>{doctor.name}</option>)}
          </FormField>
          <FormField label="Date" type="date" error={errors.date} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <FormField label="Time" type="time" error={errors.time} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
          <div className="md:col-span-2">
            <FormField label="Notes" as="textarea" rows="4" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
          <div className="md:col-span-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-2xl bg-primary-600 px-4 py-3 text-white">
              Save Appointment
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
