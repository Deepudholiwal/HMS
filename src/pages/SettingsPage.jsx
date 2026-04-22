import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import ThemeToggle from "../components/ThemeToggle";
import { userProfile } from "../utils/mockData";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage profile details, hospital information, and preferred interface theme." />
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <h3 className="text-lg font-semibold">Profile Settings</h3>
          <div className="mt-5 grid gap-4">
            <FormField label="Full Name" value={userProfile.name} readOnly />
            <FormField label="Role" value={userProfile.role} readOnly />
            <FormField label="Email" value={userProfile.email} readOnly />
          </div>
        </section>
        <section className="glass-card rounded-[28px] p-4 sm:p-5 lg:p-6">
          <h3 className="text-lg font-semibold">Hospital Info</h3>
          <div className="mt-5 grid gap-4">
            <FormField label="Hospital Name" value={userProfile.hospital} readOnly />
            <FormField label="Branch" value="Downtown Campus" readOnly />
            <FormField label="Support Contact" value="+1 555-1100" readOnly />
          </div>
          <div className="mt-6 rounded-3xl bg-slate-100 p-4 dark:bg-slate-800">
            <p className="text-sm font-medium">Theme Preferences</p>
            <div className="mt-4">
              <ThemeToggle />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
