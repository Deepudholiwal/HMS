import { Inbox } from "lucide-react";

export default function EmptyState({ title, description }) {
  return (
    <div className="glass-card flex flex-col items-center justify-center rounded-[28px] px-6 py-14 text-center">
      <div className="mb-4 rounded-3xl bg-slate-100 p-4 text-primary-600 dark:bg-slate-800">
        <Inbox size={26} />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-slate-500 dark:text-slate-300">{description}</p>
    </div>
  );
}
