import { redirect } from "next/navigation";
import { Settings, ShieldCheck, UserCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileImageSettingsCard } from "@/components/ProfileImageSettingsCard";
import { getAdminSession } from "@/lib/session";
import { getTranslations } from "next-intl/server";

export default async function AdminConfiguracionPage() {
  const t = await getTranslations("Admin.settings");
  const user = await getAdminSession();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3">
        <Badge className="w-fit rounded-full border-none bg-blue-50 dark:bg-blue-950/30 px-4 py-1 text-blue-600 dark:text-blue-400 font-bold">
          {t("badge")}
        </Badge>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">{t("title")}</h1>
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 font-medium">
          {t("desc")}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <ProfileImageSettingsCard
          title={t("profileTitle")}
          description={t("profileDesc")}
          folder="avatars"
          initialImage={user.image}
          name={user.name}
          accentClassName="bg-blue-600 hover:bg-blue-700"
          profileType="admin"
        />

        <Card className="border-none shadow-xl bg-white dark:bg-slate-900 dark:border dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-xl font-black text-slate-900 dark:text-white">{t("infoCardTitle")}</CardTitle>
            <CardDescription className="font-medium text-slate-500 dark:text-slate-400">
              {t("infoCardDesc")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow icon={<UserCircle2 className="h-4 w-4 text-blue-600" />} label={t("name")} value={user.name} />
            <InfoRow icon={<ShieldCheck className="h-4 w-4 text-blue-600" />} label={t("role")} value={user.role} />
            <InfoRow icon={<Settings className="h-4 w-4 text-blue-600" />} label={t("email")} value={user.email} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {icon}
        {label}
      </div>
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{value}</p>
    </div>
  );
}
