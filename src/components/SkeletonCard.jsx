export default function SkeletonCard() {
  return (
    <div className="glass-card animate-pulse rounded-[28px] p-5">
      <div className="h-2 w-16 rounded-full bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-9 w-24 rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 h-5 w-20 rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}
