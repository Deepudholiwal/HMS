import { useState } from "react";
import { LayoutGrid, Plus, Table2 } from "lucide-react";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";

const doctorForm = { name: "", department: "", schedule: "", contact: "", specialization: "", availability: "" };

export default function DoctorsPage() {
  const doctors = useHmsStore((state) => state.doctors);
  const addDoctor = useHmsStore((state) => state.addDoctor);
  const [view, setView] = useState("grid");
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(doctorForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.department || !form.schedule || !form.contact) return;
    addDoctor({
      ...form,
      specialization: form.specialization || form.department,
      availability: form.availability || form.schedule,
    });
    setForm(doctorForm);
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctors"
        description="Monitor department staffing, doctor schedules, and quick roster additions."
        action={
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-end">
            <button onClick={() => setView("grid")} className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm sm:w-auto ${view === "grid" ? "bg-primary-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
              <LayoutGrid size={18} />
              Grid
            </button>
            <button onClick={() => setView("table")} className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm sm:w-auto ${view === "table" ? "bg-primary-600 text-white" : "bg-slate-100 dark:bg-slate-800"}`}>
              <Table2 size={18} />
              Table
            </button>
            <button onClick={() => setOpen(true)} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white sm:w-auto">
              <Plus size={18} />
              Add Doctor
            </button>
          </div>
        }
      />
      {view === "grid" ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="glass-card rounded-[28px] p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">{doctor.name}</h3>
                  <p className="text-sm text-primary-600 dark:text-primary-300">{doctor.specialization}</p>
                </div>
                <div className="w-fit rounded-2xl bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">{doctor.department}</div>
              </div>
              <div className="mt-5 space-y-3 text-sm text-slate-500 dark:text-slate-300">
                <p>Availability: {doctor.availability}</p>
                <p>Schedule: {doctor.schedule}</p>
                <p>Contact: {doctor.contact}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <DataTable
            columns={[
              { key: "name", label: "Name" },
              { key: "specialization", label: "Specialization" },
              { key: "availability", label: "Availability" },
              { key: "contact", label: "Contact" },
            ]}
            rows={doctors}
            emptyTitle="No doctors available"
            emptyDescription="Add doctor profiles to build out the roster."
          />
        </section>
      )}
      <Modal open={open} title="Add Doctor" onClose={() => setOpen(false)}>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <FormField label="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
          <FormField label="Schedule" value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} />
          <FormField label="Phone" value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
          <FormField label="Specialization" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} />
          <FormField label="Availability" value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} />
          <div className="md:col-span-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-2xl bg-primary-600 px-4 py-3 text-white">
              Save Doctor
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
