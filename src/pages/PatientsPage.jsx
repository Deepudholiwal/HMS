import { useMemo, useState } from "react";
import { Edit3, Plus, Search } from "lucide-react";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";

const initialForm = { name: "", age: "", gender: "Female", contact: "", address: "", medicalHistory: "", status: "Outpatient" };

export default function PatientsPage() {
  const patients = useHmsStore((state) => state.patients);
  const addPatient = useHmsStore((state) => state.addPatient);
  const updatePatient = useHmsStore((state) => state.updatePatient);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const filtered = useMemo(
    () =>
      patients.filter((patient) => {
        const matchesQuery = [patient.id, patient.name, patient.contact].join(" ").toLowerCase().includes(query.toLowerCase());
        const matchesStatus = statusFilter === "All" || patient.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [patients, query, statusFilter]
  );

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const openCreate = () => {
    setEditingId(null);
    setForm(initialForm);
    setErrors({});
    setOpen(true);
  };

  const openEdit = (patient) => {
    setEditingId(patient.id);
    setForm({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      contact: patient.contact,
      address: patient.address,
      medicalHistory: patient.medicalHistory,
      status: patient.status,
    });
    setErrors({});
    setOpen(true);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Patient name is required.";
    if (!form.age || Number(form.age) <= 0) nextErrors.age = "Enter a valid age.";
    if (!form.contact.trim()) nextErrors.contact = "Phone is required.";
    if (!form.address.trim()) nextErrors.address = "Address is required.";
    if (Object.keys(nextErrors).length) return setErrors(nextErrors);

    if (editingId) updatePatient(editingId, { ...form, age: Number(form.age) });
    else addPatient({ ...form, age: Number(form.age) });
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description="Manage patient records, admissions, and quick profile updates."
        action={
          <button onClick={openCreate} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-600/25 sm:w-auto">
            <Plus size={18} />
            Add Patient
          </button>
        }
      />
      <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
            <Search size={18} className="text-slate-400" />
            <input className="w-full bg-transparent outline-none" placeholder="Search by patient ID, name, or contact" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:w-auto dark:border-slate-700 dark:bg-slate-900" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All</option>
            <option>Admitted</option>
            <option>Outpatient</option>
            <option>Discharged</option>
            <option>Critical</option>
          </select>
        </div>
        <DataTable
          columns={[
            { key: "id", label: "Patient ID" },
            { key: "name", label: "Name" },
            { key: "age", label: "Age" },
            { key: "gender", label: "Gender" },
            { key: "contact", label: "Contact" },
            { key: "status", label: "Status", type: "status" },
            {
              key: "actions",
              label: "Actions",
              render: (row) => (
                <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold dark:bg-slate-800" onClick={() => openEdit(row)}>
                  <Edit3 size={14} />
                  Edit
                </button>
              ),
            },
          ]}
          rows={paginated}
          emptyTitle="No patients found"
          emptyDescription="Try another search term or add a new patient record."
        />
        <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-300">
          <p className="order-2 sm:order-1">
            Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, filtered.length)} of {filtered.length}
          </p>
          <div className="order-1 flex w-full items-center gap-2 sm:order-2 sm:w-auto">
            <button className="flex-1 rounded-2xl bg-slate-100 px-4 py-2 disabled:opacity-50 sm:flex-none dark:bg-slate-800" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>
              Previous
            </button>
            <button className="flex-1 rounded-2xl bg-slate-100 px-4 py-2 disabled:opacity-50 sm:flex-none dark:bg-slate-800" disabled={page === totalPages} onClick={() => setPage((current) => current + 1)}>
              Next
            </button>
          </div>
        </div>
      </section>
      <Modal open={open} title={editingId ? "Edit Patient" : "Add Patient"} onClose={() => setOpen(false)}>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Name" value={form.name} error={errors.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <FormField label="Age" type="number" value={form.age} error={errors.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          <FormField label="Gender" as="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
          </FormField>
          <FormField label="Phone" value={form.contact} error={errors.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
          <FormField label="Status" as="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option>Admitted</option>
            <option>Outpatient</option>
            <option>Discharged</option>
            <option>Critical</option>
          </FormField>
          <div className="md:col-span-2">
            <FormField label="Address" value={form.address} error={errors.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <FormField label="Medical History" as="textarea" rows="4" value={form.medicalHistory} onChange={(e) => setForm({ ...form, medicalHistory: e.target.value })} />
          </div>
          <div className="md:col-span-2 flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="rounded-2xl bg-slate-100 px-4 py-3 font-medium dark:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-2xl bg-primary-600 px-4 py-3 font-medium text-white">
              Save Patient
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
