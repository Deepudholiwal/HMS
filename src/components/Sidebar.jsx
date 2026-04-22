import {
  Activity,
  CalendarDays,
  ClipboardList,
  CreditCard,
  FileBarChart2,
  FlaskConical,
  LayoutDashboard,
  Pill,
  Settings,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { sidebarLinks } from "../utils/mockData";
import { cn } from "../utils/helpers";

const iconMap = {
  Dashboard: LayoutDashboard,
  Patients: Users,
  Appointments: CalendarDays,
  Doctors: Stethoscope,
  Billing: CreditCard,
  Pharmacy: Pill,
  "Lab Tests": FlaskConical,
  Reports: FileBarChart2,
  Settings,
};

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <motion.aside
        animate={{ width: open ? 280 : 92 }}
        className={cn(
          "glass-card fixed inset-y-3 left-3 z-40 hidden overflow-hidden md:block lg:inset-y-4 lg:left-4",
          open ? "xl:w-[280px]" : "xl:w-[92px]"
        )}
      >
        <SidebarContent open={open} onClose={onClose} />
      </motion.aside>
      <aside
        className={cn(
          "glass-card fixed inset-y-3 left-3 z-40 w-[calc(100vw-1.5rem)] max-w-[320px] overflow-hidden md:hidden",
          open ? "translate-x-0" : "-translate-x-[120%]",
          "transition-transform duration-300"
        )}
      >
        <SidebarContent open onClose={onClose} />
      </aside>
      <div className={cn("hidden md:block", open ? "w-[296px] lg:w-[312px]" : "w-[108px] lg:w-[124px]")} />
    </>
  );
}

function SidebarContent({ open, onClose }) {
  return (
    <div className="flex h-full flex-col p-3 sm:p-4">
      <div className="mb-6 flex items-center justify-between sm:mb-8">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-600/30">
            <Activity size={22} />
          </div>
          {open && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-600 dark:text-primary-300">CareSync</p>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white">Hospital OS</h1>
            </div>
          )}
        </div>
        <button className="rounded-2xl p-2 text-slate-500 md:hidden" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      <nav className="scrollbar-thin flex-1 space-y-2 overflow-y-auto pr-1">
        {sidebarLinks.map((item) => {
          const Icon = iconMap[item.label];
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition",
                  isActive
                    ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                )
              }
            >
              <Icon size={20} />
              {open && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>
      <div className="mt-3 rounded-3xl bg-slate-100 p-4 dark:bg-slate-800">
        <div className="mb-3 flex items-center gap-3">
          <div className="rounded-2xl bg-white p-2 text-primary-600 dark:bg-slate-900">
            <ClipboardList size={18} />
          </div>
          {open && <p className="font-semibold">Shift Summary</p>}
        </div>
        {open && <p className="text-sm text-slate-500 dark:text-slate-300">12 pending tasks need staff review today.</p>}
      </div>
    </div>
  );
}
