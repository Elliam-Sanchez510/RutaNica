import { redirect } from "next/navigation";
import { Settings, UserCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProfileImageSettingsCard } from "@/components/ProfileImageSettingsCard";
import { getUserSession } from "@/lib/session";

export default async function DashboardConfiguracionPage() {
  const user = await getUserSession();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3">
        <Badge className="w-fit rounded-full border-none bg-blue-50 px-4 py-1 text-blue-600">
          Configuracion de cuenta
        </Badge>
        <h1 className="text-3xl font-black text-slate-900">Perfil del socio</h1>
        <p className="max-w-2xl text-slate-500 font-medium">
          Actualiza la imagen principal de tu cuenta para que turistas y clientes te reconozcan con facilidad.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <ProfileImageSettingsCard
          title="Foto del perfil"
          description="Esta imagen aparece en tu panel, en tus destinos publicados y en la vista publica del sitio."
          folder="avatars"
          initialImage={user.image}
          name={user.name}
          accentClassName="bg-blue-600"
          profileType="user"
        />

        <Card className="border-none shadow-xl bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black text-slate-900">Datos visibles</CardTitle>
            <CardDescription className="font-medium text-slate-500">
              Resumen rapido de tu cuenta actual.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow icon={<UserCircle2 className="h-4 w-4 text-blue-600" />} label="Nombre" value={user.name} />
            <InfoRow icon={<Settings className="h-4 w-4 text-blue-600" />} label="Rol" value={user.role} />
            <InfoRow icon={<UserCircle2 className="h-4 w-4 text-blue-600" />} label="Correo" value={user.email} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
        {icon}
        {label}
      </div>
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}
