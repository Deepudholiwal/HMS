import { useState } from "react";
import { ResponsiveContainer, Area, AreaChart, Bar, BarChart, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import ChartCard from "../components/ChartCard";
import PageHeader from "../components/PageHeader";
import { reportRevenue } from "../utils/mockData";

export default function ReportsPage() {
  const [range, setRange] = useState("Last 7 Days");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Review operational performance using quick date filters and executive-ready charts."
        action={
          <select className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 sm:w-auto dark:border-slate-700 dark:bg-slate-900" value={range} onChange={(e) => setRange(e.target.value)}>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Quarter</option>
          </select>
        }
      />
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Daily Revenue" subtitle={`Revenue trend for ${range.toLowerCase()}.`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={reportRevenue}>
              <defs>
                <linearGradient id="revenueFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Area dataKey="revenue" stroke="#2563eb" fill="url(#revenueFill)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Patient Visits" subtitle="Daily visit count across inpatient and outpatient units.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={reportRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="visits" fill="#0f766e" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
