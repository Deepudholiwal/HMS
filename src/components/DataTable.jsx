import EmptyState from "./EmptyState";
import StatusBadge from "./StatusBadge";

export default function DataTable({ columns, rows, emptyTitle, emptyDescription }) {
  if (!rows.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <>
      <div className="hidden overflow-hidden rounded-[28px] border border-slate-200 sm:block dark:border-slate-800">
        <div className="scrollbar-thin overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-100/80 dark:bg-slate-800/70">
              <tr>
                {columns.map((column) => (
                  <th key={column.key} className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-300">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white/60 dark:divide-slate-800 dark:bg-slate-900/30">
              {rows.map((row, index) => (
                <tr key={row.id || index} className="transition hover:bg-slate-50/80 dark:hover:bg-slate-800/50">
                  {columns.map((column) => {
                    const value = row[column.key];
                    return (
                      <td key={column.key} className="whitespace-nowrap px-5 py-4 text-sm text-slate-600 dark:text-slate-200">
                        {column.type === "status" ? <StatusBadge status={value} /> : column.render ? column.render(row) : value}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-3 sm:hidden">
        {rows.map((row, index) => (
          <article key={row.id || index} className="glass-card rounded-[24px] p-4">
            <div className="space-y-3">
              {columns.map((column) => {
                const value = row[column.key];
                return (
                  <div key={column.key} className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-3 last:border-none last:pb-0 dark:border-slate-800">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">{column.label}</span>
                    <div className="min-w-0 text-right text-sm text-slate-700 dark:text-slate-200">
                      {column.type === "status" ? <StatusBadge status={value} /> : column.render ? column.render(row) : <span className="break-words">{value}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
