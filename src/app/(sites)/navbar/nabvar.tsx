"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { getUserSession, logoutUser } from "@/lib/session";
import { useRouter } from "next/navigation";
// import { logout } from "@/app/actions/logout";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [session, setSession] = useState<{ name: string; email: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    async function fetchSession() {
      const user = await getUserSession();
      if (user) setSession(user as { name: string; email: string });
    }
    fetchSession();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    setSession(null);
    router.push("/login");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <span className="font-sans text-lg font-semibold">RutaNica</span>
            </Link>

            {/* Menú de escritorio */}
            <div className="hidden items-center gap-6 md:flex">
              <Link href="/explorar" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Compass className="h-4 w-4" />
                Explorar
              </Link>
              <Link href="/rutas" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Map className="h-4 w-4" />
                Rutas
              </Link>
              <Link href="/actividades" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Compass className="h-4 w-4" />
                Actividades
              </Link>
              <Link href="/promociones" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Tag className="h-4 w-4" />
                Promociones
              </Link>
              <Link href="/amigos" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
                <Users className="h-4 w-4" />
                Amigos
              </Link>
            </div>
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-3 md:flex">
              {/* Mostrar según sesión */}
              {!session ? (
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Iniciar Sesión</Link>
                </Button>
              ) : (
                <div className="relative group">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                  >
                    <UserCircle className="h-5 w-5 text-blue-600" />
                    {session.name.split(" ")[0]}
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-background shadow-lg">
                      <Link
                        href="/profile"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Settings className="h-4 w-4" /> Ver Perfil
                      </Link>

                      <Link
                        href="/reservations"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <BookIcon className="h-4 w-4" /> Reservaciones
                      </Link>

                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground w-full text-left"
                      >
                        <LogOut className="h-4 w-4" /> Cerrar Sesión
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Menú móvil */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent md:hidden"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {isMenuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="space-y-1 px-4 pb-3 pt-2">
            <Link
              href="/explorar"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              <Compass className="h-5 w-5" /> Explorar Lugares
            </Link>
            <Link
              href="/rutas"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              <Map className="h-5 w-5" /> Rutas Turísticas
            </Link>
            <Link
              href="/actividades"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              <Compass className="h-5 w-5" /> Actividades
            </Link>
            <Link
              href="/promociones"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              <Tag className="h-5 w-5" /> Promociones
            </Link>
            <Link
              href="/amigos"
              className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={() => setIsMenuOpen(false)}
            >
              <Users className="h-5 w-5" /> Amigos
            </Link>

            {/* Perfil móvil */}
            {session && (
              <div className="mt-4 border-t border-border pt-3">
                <Link
                  href="/perfil"
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <UserCircle className="h-5 w-5 text-blue-600" /> Perfil
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground w-full text-left"
                >
                  <LogOut className="h-5 w-5" /> Cerrar Sesión
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
