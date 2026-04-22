import { useEffect, useState } from "react";
import { ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis, BarChart, Bar } from "recharts";
import ChartCard from "../components/ChartCard";
import MetricCard from "../components/MetricCard";
import PageHeader from "../components/PageHeader";
import SkeletonCard from "../components/SkeletonCard";
import { metrics, patientGrowthData, recentActivities, revenueData } from "../utils/mockData";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader title="Hospital Dashboard" description="Live overview of patient flow, staff operations, and financial performance." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {loading ? metrics.map((metric) => <SkeletonCard key={metric.title} />) : metrics.map((metric) => <MetricCard key={metric.title} {...metric} />)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <ChartCard title="Patient Growth" subtitle="New and returning patient volume over the last 6 months.">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={patientGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="patients" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Revenue Analytics" subtitle="Daily collections snapshot across active units.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.3} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="revenue" fill="#14b8a6" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Recent Activities</h3>
            <p className="text-sm text-slate-500 dark:text-slate-300">Critical updates across operations, billing, and diagnostics.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {recentActivities.map((item) => (
            <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="font-medium">{item}</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Updated just now by hospital operations staff.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
