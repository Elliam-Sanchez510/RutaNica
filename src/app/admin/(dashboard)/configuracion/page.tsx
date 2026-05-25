import { redirect } from "next/navigation";
import { Settings, ShieldCheck, UserCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileImageSettingsCard } from "@/components/ProfileImageSettingsCard";
import { getAdminSession } from "@/lib/session";

export default async function AdminConfiguracionPage() {
  const user = await getAdminSession();

  if (!user) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3">
        <Badge className="w-fit rounded-full border-none bg-emerald-50 dark:bg-emerald-950/30 px-4 py-1 text-emerald-600 dark:text-emerald-400">
          Ajustes de administrador
        </Badge>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white">Perfil administrativo</h1>
        <p className="max-w-2xl text-zinc-500 dark:text-zinc-400 font-medium">
          Mantiene tu avatar actualizado para el panel y para la gestion interna de usuarios.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <ProfileImageSettingsCard
          title="Foto del administrador"
          description="Tu imagen se refleja en la cabecera del panel y en listados internos donde aparezca tu cuenta."
          folder="avatars"
          initialImage={user.image}
          name={user.name}
          accentClassName="bg-emerald-600"
          profileType="admin"
        />

        <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 dark:border dark:border-zinc-800">
          <CardHeader>
            <CardTitle className="text-xl font-black text-zinc-900 dark:text-white">Resumen de cuenta</CardTitle>
            <CardDescription className="font-medium text-zinc-500 dark:text-zinc-400">
              Informacion base de la sesion administrativa.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow icon={<UserCircle2 className="h-4 w-4 text-emerald-600" />} label="Nombre" value={user.name} />
            <InfoRow icon={<ShieldCheck className="h-4 w-4 text-emerald-600" />} label="Rol" value={user.role} />
            <InfoRow icon={<Settings className="h-4 w-4 text-emerald-600" />} label="Correo" value={user.email} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
        {icon}
        {label}
      </div>
      <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">{value}</p>
    </div>
  );
}
