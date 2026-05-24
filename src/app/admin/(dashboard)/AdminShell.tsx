"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Map,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
  Search,
  Bell,
  Globe,
  ChevronRight,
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
  return (
    <AdminThemeProvider>
      <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
        {/* Sidebar */}
        <aside className="w-64 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-r border-zinc-200 dark:border-zinc-800 flex-shrink-0 flex flex-col shadow-[0_0_20px_rgba(0,0,0,0.02)] fixed inset-y-0 z-50 transition-all duration-300">
          <div className="h-20 flex items-center px-6 border-b border-zinc-100 dark:border-zinc-800/50">
            <Link href="/admin" className="flex items-center gap-3 group">
              <div className="h-10 w-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl text-zinc-900 dark:text-white tracking-tighter leading-none">RUTA</span>
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-[0.2em]">Nica Admin</span>
              </div>
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto py-8 px-4 scrollbar-none">
            <div className="mb-4 px-2">
              <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-4 px-2">Gestión</p>
              <nav className="space-y-1.5">
                <AdminNavLink href="/admin" icon={<LayoutDashboard className="h-5 w-5" />} label="Visión General" />
                <AdminNavLink href="/admin/destinos" icon={<Map className="h-5 w-5" />} label="Destinos" />
                <AdminNavLink href="/admin/reservaciones" icon={<Bell className="h-5 w-5" />} label="Reservaciones" />
                <AdminNavLink href="/admin/usuarios" icon={<Users className="h-5 w-5" />} label="Usuarios" />
                <AdminNavLink href="/admin/categorias" icon={<Tag className="h-5 w-5" />} label="Categorías" />
              </nav>
            </div>

            <div className="mt-8 px-2">
              <p className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mb-4 px-2">Sistema</p>
              <nav className="space-y-1.5">
                <AdminNavLink href="/admin/configuracion" icon={<Settings className="h-5 w-5" />} label="Ajustes" />
              </nav>
            </div>
          </div>

          <div className="p-4 border-t border-zinc-100 dark:border-zinc-800/50">
            <Link
              href="/"
              className="group flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all duration-300 text-sm font-semibold rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
            >
              <Globe className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Sitio Público
              <ChevronRight className="h-4 w-4 ml-auto opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0 pl-64">
          {/* Top Header */}
          <header className="h-20 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-md border-b border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between px-10 sticky top-0 z-40 transition-all duration-300">
            <div className="flex items-center gap-6 flex-1">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>

              <div className="relative max-w-md w-full group hidden lg:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 transition-colors group-focus-within:text-emerald-500" />
                <Input
                  placeholder="Buscar..."
                  className="pl-10 bg-zinc-100/50 dark:bg-zinc-900/50 border-transparent focus:border-emerald-500/50 focus:ring-0 rounded-full transition-all h-10 w-full"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Theme toggle */}
              <AdminThemeToggle />

              <Button
                variant="ghost"
                size="icon"
                className="relative text-zinc-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-full"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-emerald-500 rounded-full border-2 border-white dark:border-zinc-950"></span>
              </Button>

              <div className="h-8 w-px bg-zinc-200 dark:bg-zinc-800 mx-1"></div>

              <DropdownMenu>
                <DropdownMenuTrigger className="focus:outline-none">
                  <div className="flex items-center gap-3 p-1.5 pr-4 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all cursor-pointer group">
                    <Avatar className="h-9 w-9 border-2 border-emerald-500/20 transition-all group-hover:border-emerald-500">
                      <AvatarImage src={user?.image || undefined} alt={user?.name || "Admin"} />
                      <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-bold text-xs">
                        {user?.name?.charAt(0) || "A"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-start leading-tight hidden sm:flex">
                      <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{user?.name}</span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-wider">{user?.role}</span>
                    </div>
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mt-3 p-2 rounded-2xl shadow-2xl border-zinc-200 dark:border-zinc-800" align="end">
                  <DropdownMenuLabel className="font-normal p-3">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-bold leading-none">{user?.name}</p>
                      <p className="text-xs leading-none text-zinc-500 italic mt-1">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuGroup className="space-y-1">
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-2 px-3 focus:bg-emerald-50 dark:focus:bg-emerald-950/30 focus:text-emerald-600 dark:focus:text-emerald-400 transition-colors">
                      <Link href="/admin/configuracion">
                        <Users className="mr-3 h-4 w-4" />
                        <span className="font-semibold">Mi Perfil</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl py-2 px-3 focus:bg-emerald-50 dark:focus:bg-emerald-950/30 focus:text-emerald-600 dark:focus:text-emerald-400 transition-colors">
                      <Link href="/admin/configuracion">
                        <Settings className="mr-3 h-4 w-4" />
                        <span className="font-semibold">Ajustes</span>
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
                        Cerrar Sesión Admin
                      </button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Scrollable Content Area */}
          <div className="flex-1 p-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent">
            <div className="max-w-7xl mx-auto">{children}</div>
          </div>
        </main>
      </div>
    </AdminThemeProvider>
  );
}

function AdminNavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 text-zinc-500 dark:text-zinc-400 hover:bg-white dark:hover:bg-zinc-800 hover:text-emerald-600 dark:hover:text-emerald-400 hover:shadow-sm rounded-xl font-bold text-sm transition-all duration-300 group"
    >
      <div className="transition-transform group-hover:scale-110 group-hover:rotate-3 text-zinc-400 group-hover:text-emerald-500">
        {icon}
      </div>
      {label}
      <div className="ml-auto h-1.5 w-1.5 bg-emerald-500 rounded-full opacity-0 group-hover:opacity-100 transition-all"></div>
    </Link>
  );
}
