"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  MapPin,
  Tag,
  Users,
  Map,
  Compass,
  UserCircle,
  LogOut,
  Settings,
  BookIcon,
  ChevronDown,
  Bell,
  LayoutDashboard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [session, setSession] = useState<{ name: string; email: string; role?: string } | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    async function fetchSession() {
      try {
        const response = await fetch("/api/session");
        if (!response.ok) return;
        const data = await response.json();
        if (data.user) setSession(data.user as { name: string; email: string; role?: string });
      } catch (error) {
        console.error("Error fetching session:", error);
      }
    }
    fetchSession();

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/logout", { method: "POST" });
      if (response.ok) {
        setSession(null);
        router.push("/login");
      }
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const navLinks = [
    { href: "/explorar", label: "Explorar", icon: Compass },
    { href: "/rutas", label: "Rutas", icon: Map },
    { href: "/actividades", label: "Actividades", icon: Compass },
    { href: "/promociones", label: "Promociones", icon: Tag },
    { href: "/amigos", label: "Amigos", icon: Users },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
        scrolled 
          ? "top-2 mx-4 rounded-2xl border border-white/20 bg-white/70 shadow-lg backdrop-blur-xl" 
          : "top-0 border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <Link href="/" className="group flex items-center gap-2">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110 group-hover:rotate-3">
                <MapPin className="h-6 w-6 text-white" />
                <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-orange-500 border-2 border-white animate-pulse" />
              </div>
              <span className="bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-xl font-black tracking-tight text-transparent">
                RutaNica
              </span>
            </Link>

            {/* Menú de escritorio */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link 
                    key={link.href}
                    href={link.href} 
                    className={cn(
                      "group relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
                      isActive 
                        ? "bg-blue-50 text-blue-600 shadow-sm shadow-blue-100" 
                        : "text-slate-600 hover:bg-slate-100/50 hover:text-blue-600"
                    )}
                  >
                    <link.icon className={cn(
                      "h-4 w-4 transition-transform group-hover:scale-110",
                      isActive ? "text-blue-600" : "text-slate-400 group-hover:text-blue-500"
                    )} />
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-600" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <Button variant="ghost" size="icon" className="relative rounded-full text-slate-500 hover:bg-slate-100 hover:text-blue-600 transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white" />
              </Button>

              {!session ? (
                <Button variant="default" size="sm" asChild className="rounded-full bg-blue-600 px-6 font-semibold shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95">
                  <Link href="/login">Iniciar Sesión</Link>
                </Button>
              ) : (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-1 rounded-full p-0.5 transition-all hover:ring-2 hover:ring-blue-100 focus:outline-none">
                      <Avatar className="h-9 w-9 border-2 border-white shadow-md ring-1 ring-slate-200">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs font-bold">
                          {session.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <ChevronDown className="h-4 w-4 text-slate-400" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 mt-3 overflow-hidden rounded-2xl p-2 shadow-2xl border-slate-100/50 backdrop-blur-xl animate-in fade-in-0 zoom-in-95">
                    <div className="flex items-center gap-3 px-3 py-4 bg-slate-50/50 rounded-xl mb-2">
                      <Avatar className="h-10 w-10 border border-white shadow-sm">
                        <AvatarFallback className="bg-blue-100 text-blue-600 font-bold">
                          {session.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col space-y-0.5">
                        <p className="text-sm font-bold leading-none text-slate-900">{session.name}</p>
                        <p className="text-[11px] leading-none text-slate-500 truncate max-w-[140px]">{session.email}</p>
                      </div>
                    </div>
                    
                    <DropdownMenuItem asChild className="rounded-lg focus:bg-blue-50 focus:text-blue-600 cursor-pointer py-2.5">
                      <Link href="/dashboard" className="flex w-full items-center gap-3 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100/50">
                          <LayoutDashboard className="h-4 w-4 text-indigo-600" />
                        </div>
                        Panel de Socio
                      </Link>
                    </DropdownMenuItem>
                    
                    <DropdownMenuItem asChild className="rounded-lg focus:bg-blue-50 focus:text-blue-600 cursor-pointer py-2.5">
                      <Link href="/perfil" className="flex w-full items-center gap-3 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100/50">
                          <UserCircle className="h-4 w-4 text-blue-600" />
                        </div>
                        Mi Perfil
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="rounded-lg focus:bg-blue-50 focus:text-blue-600 cursor-pointer py-2.5">
                      <Link href="/reservations" className="flex w-full items-center gap-3 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100/50">
                          <BookIcon className="h-4 w-4 text-orange-600" />
                        </div>
                        Reservaciones
                      </Link>
                    </DropdownMenuItem>
                    
                    <DropdownMenuItem asChild className="rounded-lg focus:bg-blue-50 focus:text-blue-600 cursor-pointer py-2.5">
                      <Link href="/ajustes" className="flex w-full items-center gap-3 font-medium">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100/50">
                          <Settings className="h-4 w-4 text-slate-600" />
                        </div>
                        Ajustes
                      </Link>
                    </DropdownMenuItem>
                    
                    <DropdownMenuSeparator className="my-2 bg-slate-100" />
                    
                    <DropdownMenuItem 
                      onClick={handleLogout}
                      className="rounded-lg focus:bg-red-50 focus:text-red-600 cursor-pointer py-2.5 text-red-600 font-medium"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100/50">
                        <LogOut className="h-4 w-4 text-red-600" />
                      </div>
                      Cerrar Sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>

            {/* Menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100/50 text-slate-600 hover:bg-slate-200 transition-colors md:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {isMenuOpen && (
        <div className="border-t border-slate-100 bg-white/95 backdrop-blur-xl md:hidden overflow-hidden rounded-b-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="space-y-1 px-4 pb-6 pt-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition-all",
                    isActive 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <link.icon className={cn("h-5 w-5", isActive ? "text-white" : "text-slate-400")} />
                  {link.label}
                </Link>
              );
            })}

            {/* Perfil móvil */}
            {session && (
              <div className="mt-4 space-y-1 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3 px-4 py-2 mb-2">
                  <Avatar className="h-10 w-10 border border-slate-200">
                    <AvatarFallback className="bg-blue-50 text-blue-600 font-bold">
                      {session.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <p className="text-sm font-bold text-slate-900">{session.name}</p>
                    <p className="text-xs text-slate-500">{session.email}</p>
                  </div>
                </div>
                <Link
                  href="/perfil"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <UserCircle className="h-5 w-5 text-blue-600" /> Mi Perfil
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <LayoutDashboard className="h-5 w-5 text-indigo-600" /> Panel de Socio
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold text-red-600 hover:bg-red-50 transition-all w-full text-left"
                >
                  <LogOut className="h-5 w-5" /> Cerrar Sesión
                </button>
              </div>
            )}
            
            {!session && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <Button variant="default" className="w-full rounded-xl bg-blue-600 font-bold h-12 shadow-lg shadow-blue-200" asChild>
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>Iniciar Sesión</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
