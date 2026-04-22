export default function ChartCard({ title, subtitle, children }) {
  return (
    <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-300">{subtitle}</p>
      </div>
      <div className="h-64 sm:h-72 lg:h-80">{children}</div>
    </section>
  );
}
