import { redirect } from "next/navigation";
import { UserCircle2, Palette, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ProfileImageSettingsCard } from "@/components/ProfileImageSettingsCard";
import { getUserSession } from "@/lib/session";
import { UserThemeProvider } from "@/components/UserThemeProvider";
import { Navbar } from "@/app/[locale]/(sites)/navbar/nabvar";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

export default async function UserSettingsPage() {
  const user = await getUserSession();

  if (!user) {
    redirect("/login");
  }

  const t = await getTranslations("Settings");

  return (
    <UserThemeProvider>
      <Navbar />
      <div className="min-h-screen bg-slate-50/60 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-8">
          <div className="space-y-3">
              <Badge className="w-fit rounded-full border-none bg-blue-50 px-4 py-1 text-blue-600">
                {t("badge")}
              </Badge>
              <h1 className="text-3xl font-black text-slate-900">{t("title")}</h1>
              <p className="max-w-2xl font-medium text-slate-500">
                {t("description")}
              </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <ProfileImageSettingsCard
                title={t("profileImage.title")}
                description={t("profileImage.description")}
                folder="avatars"
                initialImage={user.image}
                name={user.name}
                accentClassName="bg-blue-600"
                profileType="user"
              />

              <Card className="border-none bg-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    {t("security.title")}
                  </CardTitle>
                  <CardDescription className="font-medium text-slate-500">
                    {t("security.description")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current_password">{t("security.currentPassword")}</Label>
                    <Input id="current_password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new_password">{t("security.newPassword")}</Label>
                    <Input id="new_password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm_password">{t("security.confirmPassword")}</Label>
                    <Input id="confirm_password" type="password" />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="bg-blue-600 hover:bg-blue-700">{t("security.save")}</Button>
                </CardFooter>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="border-none bg-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Palette className="h-5 w-5 text-blue-600" />
                    {t("appearance.title")}
                  </CardTitle>
                  <CardDescription className="font-medium text-slate-500">
                    {t("appearance.description")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>{t("appearance.theme")}</Label>
                    <ThemeSwitcher />
                  </div>
                  <div className="space-y-2">
                    <Label>{t("appearance.language")}</Label>
                    <LanguageSwitcher />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none bg-white shadow-xl">
                <CardHeader>
                  <CardTitle className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <UserCircle2 className="h-5 w-5 text-blue-600" />
                    {t("profile.title")}
                  </CardTitle>
                  <CardDescription className="font-medium text-slate-500">
                    {t("profile.description")}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t("profile.name")}</Label>
                    <Input id="name" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t("profile.email")}</Label>
                    <Input id="email" type="email" defaultValue={user.email} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">{t("profile.role")}</Label>
                    <Input id="role" defaultValue={user.role} disabled />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="bg-blue-600 hover:bg-blue-700">{t("profile.save")}</Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </UserThemeProvider>
  );
}
