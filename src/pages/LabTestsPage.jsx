import { UploadCloud } from "lucide-react";
import DataTable from "../components/DataTable";
import PageHeader from "../components/PageHeader";
import { useHmsStore } from "../store/useHmsStore";

export default function LabTestsPage() {
  const labTests = useHmsStore((state) => state.labTests);

  return (
    <div className="space-y-6">
      <PageHeader title="Lab Tests" description="Monitor diagnostics, test progress, and report upload readiness." />
      <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
        <DataTable
          columns={[
            { key: "testName", label: "Test Name" },
            { key: "patient", label: "Patient" },
            { key: "status", label: "Status", type: "status" },
            {
              key: "upload",
              label: "Report Upload",
              render: (row) => (
                <button className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold dark:bg-slate-800">
                  <UploadCloud size={14} />
                  {row.upload === "Uploaded" ? "View Report" : "Upload Report"}
                </button>
              ),
            },
          ]}
          rows={labTests}
          emptyTitle="No lab tests found"
          emptyDescription="Add diagnostic requests to begin tracking."
        />
      </section>
    </div>
  );
}
