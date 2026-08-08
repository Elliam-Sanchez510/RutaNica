"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Map,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
  Search,
  Bell,
  Menu,
  Tag,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdminThemeProvider } from "@/components/AdminThemeProvider";
import { AdminThemeToggle } from "@/components/AdminThemeToggle";
import { type ReactNode } from "react";
import { useTranslations } from "next-intl";

type AdminUser = {
  name?: string | null;
  email?: string | null;
  role?: string | null;
  image?: string | null;
};

export function AdminShell({
  children,
  user,
  logoutAction,
}: {
  children: ReactNode;
  user: AdminUser;
  logoutAction: () => Promise<void>;
}) {
  const t = useTranslations("Admin");
  return (
    <AdminThemeProvider>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 flex-shrink-0 flex flex-col shadow-[0_0_20px_rgba(0,0,0,0.02)] fixed inset-y-0 z-50 transition-all duration-300">
          <div className="h-20 flex items-center px-6 border-b border-slate-100 dark:border-slate-800/50">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-slate-900 dark:text-white tracking-tighter leading-none">{t("nav.brand")}</span>
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em]">{t("nav.brandSub")}</span>
              </div>
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto py-8 px-4 scrollbar-none">
            <div className="mb-4 px-2">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 px-2">{t("nav.sectionManagement")}</p>
              <nav className="space-y-1.5">
                <AdminNavLink href="/admin" icon={<LayoutDashboard className="h-5 w-5" />} label={t("nav.overview")} />
                <AdminNavLink href="/admin/destinos" icon={<Map className="h-5 w-5" />} label={t("nav.destinations")} />
                <AdminNavLink href="/admin/reservaciones" icon={<Bell className="h-5 w-5" />} label={t("nav.reservations")} />
                <AdminNavLink href="/admin/usuarios" icon={<Users className="h-5 w-5" />} label={t("nav.users")} />
                <AdminNavLink href="/admin/categorias" icon={<Tag className="h-5 w-5" />} label={t("nav.categories")} />
              </nav>
            </div>

            <div className="mt-8 px-2">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4 px-2">{t("nav.sectionSystem")}</p>
              <nav className="space-y-1.5">
                <AdminNavLink href="/admin/configuracion" icon={<Settings className="h-5 w-5" />} label={t("nav.settings")} />
              </nav>
            </div>
          </div>

          <div className="p-4 border-t border-slate-100 dark:border-slate-800/50">
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 pl-64">
          {/* Top Header */}
          <header className="h-20 bg-white/50 dark:bg-slate-950/50 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/50 flex items-center justify-between px-10 sticky top-0 z-40 transition-all duration-300">
            <div className="flex items-center gap-6 flex-1">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>

              <div className="relative max-w-md w-full group hidden lg:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 transition-colors group-focus-within:text-blue-600" />
                <Input
                  placeholder={t("nav.searchPlaceholder")}
                  className="pl-10 bg-slate-100/50 dark:bg-slate-900/50 border-transparent focus:border-blue-500/50 focus:ring-0 rounded-full transition-all h-10 w-full"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme toggle */}
              <AdminThemeToggle />

              <Button
                variant="ghost"
                size="icon"
                className="relative text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-blue-600 rounded-full border-2 border-white dark:border-slate-950"></span>
              </Button>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

              <DropdownMenu>
                <DropdownMenuTrigger className="focus:outline-none">
                  <div className="flex items-center gap-3 p-1.5 pr-4 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer group">
                    <Avatar className="h-9 w-9 border-2 border-blue-500/20 transition-all group-hover:border-blue-500">
                      <AvatarImage src={user?.image || undefined} alt={user?.name || "Admin"} />
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-emerald-500 text-white font-bold text-xs">
                        {user?.name?.charAt(0) || "A"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start leading-tight hidden sm:flex">
                      <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{user?.name}</span>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-black uppercase tracking-wider">{user?.role}</span>
                    </div>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mt-3 p-2 rounded-2xl shadow-2xl border-slate-200 dark:border-slate-800" align="end">
                  <DropdownMenuLabel className="font-normal p-3">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-bold leading-none">{user?.name}</p>
                      <p className="text-xs leading-none text-slate-500 italic mt-1">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuGroup className="space-y-1">
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-2 px-3 focus:bg-blue-50 dark:focus:bg-blue-950/30 focus:text-blue-600 dark:focus:text-blue-400 transition-colors">
                      <Link href="/admin/configuracion">
                        <Users className="mr-3 h-4 w-4" />
                        <span className="font-semibold">{t("header.myProfile")}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-2 px-3 focus:bg-blue-50 dark:focus:bg-blue-950/30 focus:text-blue-600 dark:focus:text-blue-400 transition-colors">
                      <Link href="/admin/configuracion">
                        <Settings className="mr-3 h-4 w-4" />
                        <span className="font-semibold">{t("header.settings")}</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem className="p-0">
                    <form action={logoutAction} className="w-full">
                      <button
                        type="submit"
                        className="w-full flex items-center px-3 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all rounded-xl font-bold text-left"
                      >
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
          <div className="flex-1 p-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-600/10 via-emerald-500/5 to-transparent">
            <div className="max-w-7xl mx-auto">{children}</div>
          </div>
        </main>
      </div>
    </AdminThemeProvider>
  );
}

function AdminNavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  const pathname = usePathname();
  const normalizedPath = pathname ? pathname.replace(/^\/(es|en)/, "") || "/" : "";
  const isActive = href === "/admin" 
    ? (normalizedPath === "/admin" || normalizedPath === "/admin/") 
    : normalizedPath.startsWith(href);

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-300 group",
        isActive
          ? "bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-lg shadow-blue-600/20"
          : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800/80 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-sm"
      )}
    >
      <div className={cn(
        "transition-transform duration-300",
        isActive 
          ? "text-white scale-110" 
          : "text-slate-400 group-hover:scale-110 group-hover:rotate-3 group-hover:text-blue-600"
      )}>
        {icon}
      </div>
      <span className={cn(isActive ? "font-black tracking-tight" : "font-semibold")}>{label}</span>
      <div className={cn(
        "ml-auto transition-all duration-300",
        isActive 
          ? "h-2 w-2 bg-white rounded-full opacity-100 shadow-sm" 
          : "h-1.5 w-1.5 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full opacity-0 group-hover:opacity-100"
      )} />
    </Link>
  );
}
