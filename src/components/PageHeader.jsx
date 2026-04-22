export default function PageHeader({ title, description, action }) {
  return (
    <div className="mb-5 flex flex-col gap-4 lg:mb-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="min-w-0">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-300">{description}</p>
      </div>
      {action ? <div className="w-full lg:w-auto">{action}</div> : null}
    </div>
  );
}
