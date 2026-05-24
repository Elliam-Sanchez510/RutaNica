import { redirect } from "next/navigation";
import { Mail, Settings, UserCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileImageSettingsCard } from "@/components/ProfileImageSettingsCard";
import { getUserSession } from "@/lib/session";
import { UserThemeProvider } from "@/components/UserThemeProvider";
import { Navbar } from "@/app/(sites)/navbar/nabvar";

export default async function UserSettingsPage() {
  const user = await getUserSession();

  if (!user) {
    redirect("/login");
  }

  return (
    <UserThemeProvider>
      <Navbar />
      <div className="min-h-screen bg-slate-50/60 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-3">
              <Badge className="w-fit rounded-full border-none bg-blue-50 px-4 py-1 text-blue-600">
                Ajustes de usuario
              </Badge>
              <h1 className="text-3xl font-black text-slate-900">Configuracion de tu cuenta</h1>
              <p className="max-w-2xl font-medium text-slate-500">
                Revisa la informacion principal de tu perfil y actualiza la foto que veran otros usuarios dentro de RutaNica.
              </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <ProfileImageSettingsCard
              title="Foto del perfil"
              description="La imagen se mostrara en tu perfil, en menus de sesion y en otras areas donde se identifique tu cuenta."
              folder="avatars"
              initialImage={user.image}
              name={user.name}
              accentClassName="bg-blue-600"
              profileType="user"
            />

            <Card className="border-none bg-white shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl font-black text-slate-900">Informacion de la cuenta</CardTitle>
                <CardDescription className="font-medium text-slate-500">
                  Datos basicos del usuario autenticado.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <InfoRow icon={<UserCircle2 className="h-4 w-4 text-blue-600" />} label="Nombre" value={user.name} />
                <InfoRow icon={<Mail className="h-4 w-4 text-blue-600" />} label="Correo" value={user.email} />
                <InfoRow icon={<Settings className="h-4 w-4 text-blue-600" />} label="Rol" value={user.role} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </UserThemeProvider>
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
