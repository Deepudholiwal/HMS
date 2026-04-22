import { motion } from "framer-motion";

const toneStyles = {
  sky: "from-sky-500 to-cyan-400",
  emerald: "from-emerald-500 to-teal-400",
  violet: "from-violet-500 to-indigo-400",
  amber: "from-amber-500 to-orange-400",
};

export default function MetricCard({ title, value, change, tone }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-card rounded-[28px] p-4 sm:p-5"
    >
      <div className={`mb-4 h-2 w-16 rounded-full bg-gradient-to-r ${toneStyles[tone]}`} />
      <p className="text-sm text-slate-500 dark:text-slate-300">{title}</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-2xl font-bold sm:text-3xl">{value}</h3>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200">
          {change}
        </span>
      </div>
    </motion.div>
  );
}
