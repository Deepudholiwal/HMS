import { Bell, ChevronDown, Menu, Search } from "lucide-react";
import { userProfile } from "../utils/mockData";

export default function Navbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-4 md:px-6 md:pt-4 xl:px-8">
      <div className="glass-card flex flex-wrap items-center gap-3 px-3 py-3 sm:px-4 md:px-6 md:py-4">
        <button className="rounded-2xl p-2 text-slate-600 md:hidden dark:text-slate-300" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="order-3 flex w-full items-center gap-3 rounded-2xl bg-slate-100 px-4 py-3 md:order-none md:flex-1 dark:bg-slate-800">
          <Search size={18} className="text-slate-400" />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            placeholder="Search patients, doctors, invoices..."
          />
        </div>
        <button className="relative rounded-2xl bg-slate-100 p-3 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
        </button>
        <div className="ml-auto flex min-w-0 items-center gap-3 rounded-2xl bg-slate-100 px-3 py-2 dark:bg-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary-600 font-semibold text-white sm:h-11 sm:w-11">
            ST
          </div>
          <div className="hidden min-w-0 text-right sm:block">
            <p className="truncate text-sm font-semibold">{userProfile.name}</p>
            <p className="truncate text-xs text-slate-500 dark:text-slate-300">{userProfile.role}</p>
          </div>
          <ChevronDown size={18} className="hidden text-slate-400 sm:block" />
        </div>
      </div>
    </header>
  );
}
