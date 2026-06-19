import { getPartnerStats, getReceivedReservations, getCategories } from "./dashboardActions";
import StatsGrid from "./components/StatsGrid";
import RecentReservationsCard from "./components/RecentReservationsCard";
import QuickActionsPanel from "./components/QuickActionsPanel";
import { getTranslations } from "next-intl/server";

export default async function DashboardPage() {
  const t = await getTranslations("Dashboard.home");
  const stats = await getPartnerStats();
  const recentReservations = await getReceivedReservations();
  const categories = await getCategories();

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t("title")}</h1>
        <p className="text-slate-500 font-medium">{t("subtitle")}</p>
      </div>

      {/* Reusable Stats Grid */}
      <StatsGrid t={t} stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentReservationsCard t={t} recentReservations={recentReservations} />
        <QuickActionsPanel t={t} categories={categories} />
      </div>
    </div>
  );
}
