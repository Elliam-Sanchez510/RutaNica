import Link from "next/link";
import {
  Settings,
  LogOut,
  Bell,
} from "lucide-react";
import { UserThemeProvider } from "@/components/UserThemeProvider";
import { UserThemeToggle } from "@/components/UserThemeToggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { getUserSession, logoutUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { getCategories } from "./dashboardActions";
import { getTranslations } from "next-intl/server";
import { DashboardContainer } from "./components/DashboardContainer";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserSession();
  const categories = await getCategories();
  const t = await getTranslations("Dashboard");

  if (!user) {
    redirect("/login");
  }

  // Header component that goes inside the container
  const headerContent = (
    <header className="h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-10 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">
          {t("header.welcome", { name: user.name.split(" ")[0] })}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <UserThemeToggle />

        <Button variant="ghost" size="icon" className="relative text-slate-500 hover:text-blue-600 rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-blue-500 rounded-full border-2 border-white dark:border-slate-950"></span>
        </Button>

        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-3 p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer">
              <Avatar className="h-9 w-9 border-2 border-white shadow-sm ring-1 ring-slate-200">
                <AvatarImage src={user.image || undefined} alt={user.name} />
                <AvatarFallback className="bg-blue-100 text-blue-600 font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mt-3 p-2 rounded-2xl shadow-2xl border-slate-200 dark:border-slate-800" align="end">
            <DropdownMenuLabel className="font-normal p-3">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-bold leading-none">{user.name}</p>
                <p className="text-xs leading-none text-slate-500 italic mt-1">{user.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-2 px-3 focus:bg-blue-50 dark:focus:bg-blue-950/30 focus:text-blue-600 transition-colors">
              <Link href="/dashboard/configuracion">
                <Settings className="mr-3 h-4 w-4" />
                <span className="font-semibold">{t("header.myProfile")}</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem className="p-0">
              <form action={async () => { "use server"; await logoutUser(); redirect("/login"); }} className="w-full">
                <button type="submit" className="w-full flex items-center px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all rounded-xl font-bold text-left">
                  <LogOut className="mr-3 h-4 w-4" />
                  {t("header.logout")}
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );

  return (
    <UserThemeProvider>
      <DashboardContainer
        categories={categories}
        header={headerContent}
      >
        {children}
      </DashboardContainer>
    </UserThemeProvider>
  );
}
