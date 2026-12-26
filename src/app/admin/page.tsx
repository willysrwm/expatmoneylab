import type { Metadata } from "next";
import { AdminDashboard } from "./admin-dashboard";

// Private dashboard for the site owner: browse the email database, export CSV,
// send the monthly newsletter. Data is only revealed with LEADS_ADMIN_KEY.
export const metadata: Metadata = {
  title: "Admin — Expat Money Lab",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
