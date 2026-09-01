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
  Zap,
  ChevronRight,
  Pin,
  PinOff,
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
import { type ReactNode, useEffect, useState } from "react";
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
  const [isPinned, setIsPinned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("admin-sidebar-pinned");
    if (saved === "true") setIsPinned(true);
  }, []);

  const isOpen = isPinned || isHovered;

  const togglePin = () => {
    const next = !isPinned;
    setIsPinned(next);
    localStorage.setItem("admin-sidebar-pinned", String(next));
  };

  return (
    <AdminThemeProvider>
      <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* Sidebar */}
        <aside
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={cn(
            "bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-shrink-0 flex flex-col fixed inset-y-0 left-0 z-50 transition-all duration-300 ease-in-out overflow-hidden shadow-[4px_0_24px_rgba(0,0,0,0.05)]",
            isOpen ? "w-60" : "w-[68px]"
          )}
        >
          <div className="flex items-center px-3.5 py-5 border-b border-slate-100 dark:border-slate-800/50 h-[72px]">
            <Link href="/admin" className="flex items-center gap-3 group min-w-0">
              <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transition-all duration-300 group-hover:scale-105 shrink-0">
                <ShieldCheck className="h-[18px] w-[18px]" />
              </div>
              <div
                className={cn(
                  "flex flex-col overflow-hidden transition-all duration-300 ease-in-out",
                  isOpen ? "opacity-100 w-[130px]" : "opacity-0 w-0"
                )}
              >
                <span className="font-black text-base tracking-tight leading-none text-slate-900 dark:text-white whitespace-nowrap">{t("nav.brand")}</span>
                <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.15em] mt-0.5 whitespace-nowrap">{t("nav.brandSub")}</span>
              </div>
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto py-4 px-2.5 scrollbar-none">
            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "opacity-100 max-h-8 mb-1" : "opacity-0 max-h-0 mb-0"
              )}
            >
              <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 pb-2.5 whitespace-nowrap">{t("nav.sectionManagement")}</p>
            </div>
            <nav className="space-y-0.5 relative">
              <AdminNavLink href="/admin" isOpen={isOpen} icon={<LayoutDashboard className="h-5 w-5" />} label={t("nav.overview")} />
              <AdminNavLink href="/admin/destinos" isOpen={isOpen} icon={<Map className="h-5 w-5" />} label={t("nav.destinations")} />
              <AdminNavLink href="/admin/reservaciones" isOpen={isOpen} icon={<Bell className="h-5 w-5" />} label={t("nav.reservations")} />
              <AdminNavLink href="/admin/usuarios" isOpen={isOpen} icon={<Users className="h-5 w-5" />} label={t("nav.users")} />
              <AdminNavLink href="/admin/categorias" isOpen={isOpen} icon={<Tag className="h-5 w-5" />} label={t("nav.categories")} />
              <AdminNavLink href="/admin/actividades" isOpen={isOpen} icon={<Zap className="h-5 w-5" />} label={t("nav.activities")} />
            </nav>

            <div
              className={cn(
                "mt-4 overflow-hidden transition-all duration-300 ease-in-out",
                isOpen ? "opacity-100 max-h-8 mb-1" : "opacity-0 max-h-0 mb-0"
              )}
            >
              <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 pb-2.5 whitespace-nowrap">{t("nav.sectionSystem")}</p>
            </div>
            <nav className="space-y-0.5 relative">
              <AdminNavLink href="/admin/configuracion" isOpen={isOpen} icon={<Settings className="h-5 w-5" />} label={t("nav.settings")} />
            </nav>
          </div>

          <div className="p-2.5 border-t border-slate-100 dark:border-slate-800/50 mt-auto space-y-0.5">
            <Link
              href="/"
              className="group flex items-center gap-2.5 py-2.5 px-2.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-all duration-200 text-sm font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/40"
            >
              <ChevronRight className="h-4 w-4 rotate-180 shrink-0 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
              <span
                className={cn(
                  "whitespace-nowrap transition-all duration-300 ease-in-out",
                  isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                )}
              >
                {t("nav.backToSite")}
              </span>
            </Link>

            <button
              onClick={togglePin}
              title={isPinned ? "Desanclar panel" : "Anclar panel"}
              className={cn(
                "flex items-center gap-2.5 w-full py-2.5 px-2.5 text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer",
                isPinned
                  ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-950/50"
                  : "text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40"
              )}
              aria-label={isPinned ? "Desanclar panel" : "Anclar panel"}
            >
              {isPinned ? <PinOff className="h-4 w-4 shrink-0" /> : <Pin className="h-4 w-4 shrink-0" />}
              <span
                className={cn(
                  "whitespace-nowrap transition-all duration-300 ease-in-out",
                  isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                )}
              >
                {isPinned ? "Desanclar panel" : "Anclar panel"}
              </span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className={cn("flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out", isOpen ? "pl-64" : "pl-[72px]")}>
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
                    <div className="hidden sm:flex flex-col items-start leading-tight">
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

function AdminNavLink({
  href,
  icon,
  label,
  isOpen,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  isOpen: boolean;
}) {
  const pathname = usePathname();
  const normalizedPath = pathname ? pathname.replace(/^\/(es|en)/, "") || "/" : "";
  const isActive = href === "/admin"
    ? (normalizedPath === "/admin" || normalizedPath === "/admin/")
    : normalizedPath.startsWith(href);

  return (
    <Link
      href={href}
      title={label}
      aria-label={label}
      className={cn(
        "relative flex items-center rounded-xl font-bold text-sm transition-all duration-300 group py-2.5 px-2.5 gap-2.5",
        isActive
          ? "bg-slate-100 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100"
          : "text-slate-500 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800/80 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-sm"
      )}
    >
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-500 dark:bg-blue-400 rounded-r-full" />
      )}
      <div className={cn(
        "shrink-0 transition-colors duration-200",
        isActive
          ? "text-blue-600 dark:text-blue-400"
          : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
      )}>
        {icon}
      </div>
      <span
        className={cn(
          "whitespace-nowrap transition-all duration-300 ease-in-out leading-none",
          isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
        )}
      >
        {label}
      </span>
    </Link>
  );
}
