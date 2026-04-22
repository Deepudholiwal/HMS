export const sidebarLinks = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Patients", path: "/patients" },
  { label: "Appointments", path: "/appointments" },
  { label: "Doctors", path: "/doctors" },
  { label: "Billing", path: "/billing" },
  { label: "Pharmacy", path: "/pharmacy" },
  { label: "Lab Tests", path: "/lab-tests" },
  { label: "Reports", path: "/reports" },
  { label: "Settings", path: "/settings" },
];

export const metrics = [
  { title: "Total Patients", value: "2,451", change: "+12.4%", tone: "sky" },
  { title: "Today Appointments", value: "128", change: "+8.1%", tone: "emerald" },
  { title: "Total Revenue", value: "$84,320", change: "+15.2%", tone: "violet" },
  { title: "Active Doctors", value: "76", change: "+4 new", tone: "amber" },
];

export const patientGrowthData = [
  { name: "Jan", patients: 320 },
  { name: "Feb", patients: 410 },
  { name: "Mar", patients: 460 },
  { name: "Apr", patients: 520 },
  { name: "May", patients: 630 },
  { name: "Jun", patients: 710 },
];

export const revenueData = [
  { name: "Mon", revenue: 8400 },
  { name: "Tue", revenue: 9200 },
  { name: "Wed", revenue: 7600 },
  { name: "Thu", revenue: 10900 },
  { name: "Fri", revenue: 13200 },
  { name: "Sat", revenue: 9800 },
];

export const recentActivities = [
  "MRI report uploaded for Emma Wilson",
  "Dr. James Carter added to Cardiology roster",
  "Invoice INV-2008 paid successfully",
  "Critical stock alert for Amoxicillin 500mg",
];

export const initialPatients = [
  { id: "P-1001", name: "Emma Wilson", age: 29, gender: "Female", contact: "+1 555-0192", status: "Admitted", address: "12 River St", medicalHistory: "Asthma" },
  { id: "P-1002", name: "Liam Brown", age: 45, gender: "Male", contact: "+1 555-0185", status: "Outpatient", address: "45 Crest Ave", medicalHistory: "Diabetes Type 2" },
  { id: "P-1003", name: "Sophia Lee", age: 34, gender: "Female", contact: "+1 555-0171", status: "Discharged", address: "9 Maple Lane", medicalHistory: "Hypertension" },
  { id: "P-1004", name: "Noah Martin", age: 52, gender: "Male", contact: "+1 555-0150", status: "Admitted", address: "74 Hillview Dr", medicalHistory: "Cardiac observation" },
  { id: "P-1005", name: "Olivia Davis", age: 39, gender: "Female", contact: "+1 555-0144", status: "Outpatient", address: "22 Harbor Rd", medicalHistory: "Migraine" },
  { id: "P-1006", name: "Ethan Clark", age: 61, gender: "Male", contact: "+1 555-0113", status: "Critical", address: "61 Garden Park", medicalHistory: "COPD" },
];

export const initialDoctors = [
  { id: "D-21", name: "Dr. Maya Reed", department: "Cardiology", specialization: "Cardiologist", availability: "Mon-Fri, 9 AM - 5 PM", contact: "+1 555-1012", schedule: "Morning Shift" },
  { id: "D-22", name: "Dr. Alan Cooper", department: "Orthopedics", specialization: "Orthopedic Surgeon", availability: "Tue-Sat, 10 AM - 6 PM", contact: "+1 555-1018", schedule: "Day Shift" },
  { id: "D-23", name: "Dr. Nina Patel", department: "Neurology", specialization: "Neurologist", availability: "Mon-Thu, 8 AM - 4 PM", contact: "+1 555-1021", schedule: "Consultation Block" },
  { id: "D-24", name: "Dr. Omar Khan", department: "Pediatrics", specialization: "Pediatrician", availability: "Mon-Fri, 11 AM - 7 PM", contact: "+1 555-1031", schedule: "Evening Shift" },
];

export const initialAppointments = [
  { id: "A-301", patient: "Emma Wilson", doctor: "Dr. Maya Reed", date: "2026-04-23", time: "09:30", status: "Confirmed", notes: "Routine checkup" },
  { id: "A-302", patient: "Liam Brown", doctor: "Dr. Alan Cooper", date: "2026-04-23", time: "11:00", status: "Pending", notes: "Follow-up consultation" },
  { id: "A-303", patient: "Sophia Lee", doctor: "Dr. Nina Patel", date: "2026-04-24", time: "14:15", status: "Completed", notes: "Neurology review" },
  { id: "A-304", patient: "Noah Martin", doctor: "Dr. Maya Reed", date: "2026-04-25", time: "10:45", status: "Cancelled", notes: "ECG review" },
];

export const initialMedicines = [
  { id: "M-01", name: "Amoxicillin 500mg", stock: 48, price: 22, expiry: "2026-08-18" },
  { id: "M-02", name: "Paracetamol 650mg", stock: 180, price: 12, expiry: "2027-02-10" },
  { id: "M-03", name: "Insulin Glargine", stock: 26, price: 55, expiry: "2026-11-03" },
  { id: "M-04", name: "Atorvastatin 20mg", stock: 92, price: 30, expiry: "2027-01-22" },
];

export const initialLabTests = [
  { id: "L-501", testName: "Complete Blood Count", patient: "Emma Wilson", status: "Completed", upload: "Uploaded" },
  { id: "L-502", testName: "Lipid Profile", patient: "Liam Brown", status: "In Progress", upload: "Pending" },
  { id: "L-503", testName: "MRI Brain", patient: "Sophia Lee", status: "Awaiting Review", upload: "Uploaded" },
  { id: "L-504", testName: "Thyroid Panel", patient: "Olivia Davis", status: "Scheduled", upload: "Pending" },
];

export const billingServices = [
  { id: "S-1", name: "General Consultation", price: 120 },
  { id: "S-2", name: "Blood Test", price: 85 },
  { id: "S-3", name: "X-Ray", price: 140 },
  { id: "S-4", name: "Pharmacy Medicines", price: 65 },
];

export const reportRevenue = [
  { name: "Apr 17", revenue: 7200, visits: 120 },
  { name: "Apr 18", revenue: 8450, visits: 131 },
  { name: "Apr 19", revenue: 9010, visits: 142 },
  { name: "Apr 20", revenue: 10020, visits: 154 },
  { name: "Apr 21", revenue: 11280, visits: 162 },
  { name: "Apr 22", revenue: 11860, visits: 170 },
];

export const userProfile = {
  name: "Sarah Thompson",
  role: "Hospital Administrator",
  email: "sarah.thompson@caresync.health",
  hospital: "CareSync General Hospital",
};
