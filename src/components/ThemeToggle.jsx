import { Moon, Sun } from "lucide-react";
import { useHmsStore } from "../store/useHmsStore";

export default function ThemeToggle() {
  const theme = useHmsStore((state) => state.theme);
  const setTheme = useHmsStore((state) => state.setTheme);

  return (
    <button
      className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-medium dark:bg-slate-800"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      {theme === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );
}
