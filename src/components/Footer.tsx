"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

export function Footer() {
    const pathname = usePathname();
    const t = useTranslations("Footer");

    const isExcluded =
        pathname?.startsWith("/admin") ||
        pathname?.startsWith("/dashboard");

    if (isExcluded) return null;

    return (
        <footer className="w-full border-t border-border bg-background py-6 mt-10">
            <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-muted-foreground text-sm">
                <span>
                    &copy; {new Date().getFullYear()} RutaNica. {t("rights")}
                </span>

                <div className="flex gap-4">
                    <Link href="/" className="hover:underline">
                        {t("home")}
                    </Link>

                    <Link href="/explorar" className="hover:underline">
                        {t("explore")}
                    </Link>

                    <Link href="/rutas" className="hover:underline">
                        {t("routes")}
                    </Link>

                    <Link href="/contacto" className="hover:underline">
                        {t("contact")}
                    </Link>
                </div>
            </div>
        </footer>
    );
}