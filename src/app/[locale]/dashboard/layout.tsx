import Link from "next/link";
import { 
  LayoutDashboard, 
  MapPin, 
  CalendarCheck, 
  Settings, 
  LogOut, 
  Home,
  Bell,
  ChevronRight,
  PlusCircle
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
import { getCategories } from "./actions/dashboardActions";
import { AddDestinationDialog } from "./mis-destinos/AddDestinationDialog";
import { getTranslations } from "next-intl/server";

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

  return (
    <UserThemeProvider className="flex bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-shrink-0 flex flex-col fixed inset-y-0 z-50 transition-all duration-300">
        <div className="h-20 flex items-center px-8 border-b border-slate-100 dark:border-slate-800/50">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transition-all duration-300 group-hover:scale-110">
              <LayoutDashboard className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight leading-none">{t("nav.brand")}</span>
              <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">{t("nav.brandSub")}</span>
            </div>
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto py-8 px-4">
          <div className="mb-6 px-4">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">{t("nav.section")}</p>
            <nav className="space-y-1.5">
              <DashboardNavLink href="/dashboard" icon={<Home className="h-5 w-5" />} label={t("nav.home")} />
              <DashboardNavLink href="/dashboard/mis-destinos" icon={<MapPin className="h-5 w-5" />} label={t("nav.destinations")} />
              <DashboardNavLink href="/dashboard/mis-reservas" icon={<CalendarCheck className="h-5 w-5" />} label={t("nav.reservations")} />
              <DashboardNavLink href="/dashboard/configuracion" icon={<Settings className="h-5 w-5" />} label={t("nav.settings")} />
            </nav>
          </div>

          <div className="mt-8 px-4">
            <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">{t("nav.quickActions")}</p>
            <AddDestinationDialog 
              categories={categories}
              customTrigger={
                <button className="flex items-center gap-3 w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 group">
                  <PlusCircle className="h-5 w-5 transition-transform group-hover:rotate-90" />
                  {t("nav.publishNew")}
                </button>
              }
            />
          </div>
        </div>

        <div className="p-4 mt-auto border-t border-slate-100 dark:border-slate-800/50">
          <Link href="/" className="group flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 text-sm font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/20">
            <ChevronRight className="h-4 w-4 rotate-180" />
            {t("nav.backToSite")}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 pl-72">
        {/* Top Header */}
        <header className="h-20 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between px-10 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">{t("header.welcome", { name: user.name.split(" ")[0] })}</h2>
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
        
        {/* Scrollable Content Area */}
        <div className="flex-1 p-10">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </UserThemeProvider>
  );
}

function DashboardNavLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <Link 
      href={href} 
      className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-sm rounded-xl font-bold text-sm transition-all duration-300 group"
    >
      <div className="transition-transform group-hover:scale-110 text-slate-400 group-hover:text-blue-500">
        {icon}
      </div>
      {label}
    </Link>
  );
}
