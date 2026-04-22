import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";
import { formatCurrency } from "../utils/helpers";

export default function BillingPage() {
  const patients = useHmsStore((state) => state.patients);
  const services = useHmsStore((state) => state.services);
  const saveInvoice = useHmsStore((state) => state.saveInvoice);
  const [selectedPatient, setSelectedPatient] = useState(patients[0]?.name || "");
  const [selectedServices, setSelectedServices] = useState([services[0]]);

  const total = useMemo(() => selectedServices.reduce((sum, service) => sum + service.price, 0), [selectedServices]);

  const addService = (serviceId) => {
    const service = services.find((item) => item.id === serviceId);
    if (service) setSelectedServices((current) => [...current, service]);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Billing" description="Generate invoices with service-level pricing and a ready-to-export preview." />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <h3 className="text-lg font-semibold">Create Invoice</h3>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium">Patient</span>
              <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900" value={selectedPatient} onChange={(e) => setSelectedPatient(e.target.value)}>
                {patients.map((patient) => <option key={patient.id}>{patient.name}</option>)}
              </select>
            </label>
            <label className="space-y-2">
              <span className="text-sm font-medium">Add Service</span>
              <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-900" onChange={(e) => addService(e.target.value)} defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-6 space-y-3">
            {selectedServices.map((service, index) => (
              <div key={`${service.id}-${index}`} className="flex flex-col gap-3 rounded-3xl bg-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between dark:bg-slate-800">
                <div className="min-w-0">
                  <p className="font-medium">{service.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-300">Hospital service charge</p>
                </div>
                <p className="font-semibold">{formatCurrency(service.price)}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2 rounded-3xl bg-primary-600 px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium">Auto-calculated total</p>
            <p className="text-2xl font-bold">{formatCurrency(total)}</p>
          </div>
          <button onClick={() => saveInvoice({ patient: selectedPatient, services: selectedServices, total })} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white sm:w-auto dark:bg-white dark:text-slate-900">
            <Plus size={18} />
            Save Invoice Draft
          </button>
        </section>
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">Invoice Preview</h3>
              <p className="text-sm text-slate-500 dark:text-slate-300">UI-only preview ready for future PDF integration.</p>
            </div>
            <button className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm sm:w-auto dark:bg-slate-800">
              <Download size={18} />
              Download PDF
            </button>
          </div>
          <div className="mt-6 rounded-[28px] border border-dashed border-primary-300 p-5 dark:border-primary-700">
            <p className="text-sm uppercase tracking-[0.3em] text-primary-600 dark:text-primary-300">Invoice</p>
            <h4 className="mt-3 text-2xl font-bold">CareSync HMS Billing</h4>
            <div className="mt-5 space-y-3 text-sm text-slate-500 dark:text-slate-300">
              <p>Patient: {selectedPatient}</p>
              <p>Date: 2026-04-22</p>
            </div>
            <div className="mt-6 space-y-3">
              {selectedServices.map((service, index) => (
                <div key={`${service.id}-preview-${index}`} className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3 text-sm dark:border-slate-800">
                  <span>{service.name}</span>
                  <span>{formatCurrency(service.price)}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
