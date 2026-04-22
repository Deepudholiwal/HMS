import { Plus } from "lucide-react";
import { useState } from "react";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";

const medicineForm = { name: "", stock: "", price: "", expiry: "" };

export default function PharmacyPage() {
  const medicines = useHmsStore((state) => state.medicines);
  const addMedicine = useHmsStore((state) => state.addMedicine);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(medicineForm);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.stock || !form.price || !form.expiry) return;
    addMedicine({ ...form, stock: Number(form.stock), price: Number(form.price) });
    setForm(medicineForm);
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Pharmacy"
        description="Track inventory, prices, and upcoming expiry dates across medicine stock."
        action={
          <button onClick={() => setOpen(true)} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-600 px-4 py-3 text-sm font-semibold text-white sm:w-auto">
            <Plus size={18} />
            Add Medicine
          </button>
        }
      />
      <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
        <DataTable
          columns={[
            { key: "name", label: "Name" },
            { key: "stock", label: "Stock" },
            { key: "price", label: "Price" },
            { key: "expiry", label: "Expiry Date" },
          ]}
          rows={medicines}
          emptyTitle="No medicines in inventory"
          emptyDescription="Add medicines to start inventory tracking."
        />
      </section>
      <Modal open={open} title="Add Medicine" onClose={() => setOpen(false)}>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <FormField label="Medicine Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <FormField label="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <FormField label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <FormField label="Expiry Date" type="date" value={form.expiry} onChange={(e) => setForm({ ...form, expiry: e.target.value })} />
          <div className="md:col-span-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => setOpen(false)} className="rounded-2xl bg-slate-100 px-4 py-3 dark:bg-slate-800">
              Cancel
            </button>
            <button type="submit" className="rounded-2xl bg-primary-600 px-4 py-3 text-white">
              Save Medicine
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
