export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const statusStyles = {
  Admitted: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200",
  Outpatient: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
  Discharged: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  Critical: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
  Confirmed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
  Pending: "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200",
  Completed: "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-200",
  Cancelled: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200",
  "In Progress": "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-200",
  "Awaiting Review": "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200",
  Scheduled: "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
  Uploaded: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
};

export const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
