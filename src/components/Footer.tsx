"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
    const pathname = usePathname();

    const isExcluded =
        pathname?.startsWith("/admin") ||
        pathname?.startsWith("/dashboard");

    if (isExcluded) return null;

    return (
        <footer className="w-full border-t border-border bg-background py-6 mt-10">
            <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-muted-foreground text-sm">
                <span>
                    &copy; {new Date().getFullYear()} RutaNica. Todos los derechos reservados.
                </span>

                <div className="flex gap-4">
                    <Link href="/" className="hover:underline">
                        Inicio
                    </Link>

                    <Link href="/explorar" className="hover:underline">
                        Explorar
                    </Link>

                    <Link href="/rutas" className="hover:underline">
                        Rutas
                    </Link>

                    <Link href="/contacto" className="hover:underline">
                        Contacto
                    </Link>
                </div>
            </div>
        </footer>
    );
}