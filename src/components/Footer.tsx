"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { MapPin, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
    const pathname = usePathname();
    const t = useTranslations("Footer");

    const isExcluded =
        pathname?.startsWith("/admin") ||
        pathname?.startsWith("/dashboard") ||
        pathname?.startsWith("/login") ||
        pathname?.startsWith("/registro");

    if (isExcluded) return null;

    return (
        <footer className="w-full bg-slate-950 text-slate-300 py-12 mt-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
                    
                    {/* Logo & Description */}
                    <div className="lg:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center gap-2 text-white">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <span className="font-black text-2xl tracking-tight">
                                Ruta<span className="text-blue-500">Nica</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed max-w-sm text-slate-400">
                            {t("description")}
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.facebook.com/share/1D7zFpeEtN/" target="_blank" rel="noopener noreferrer" className="h-10 w-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="h-10 w-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="h-10 w-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.24-2.61.94-5.22 3.02-6.73 1.35-.97 3.04-1.44 4.69-1.33v4.06c-1.3-.08-2.6.45-3.36 1.48-.52.69-.73 1.58-.56 2.44.17 1.05.88 1.98 1.83 2.41 1.02.45 2.22.37 3.14-.23.63-.42 1.1-1.07 1.25-1.8.07-.37.06-.75.06-1.12.01-6.19.01-12.38.01-18.57h4.09z" />
                                </svg>
                            </a>
                            <a href="#" className="h-10 w-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                                <Youtube className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: EMPRESA */}
                    <div>
                        <h3 className="font-bold text-white mb-6 text-sm tracking-widest">{t("company")}</h3>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("about")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("team")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("blog")}</Link></li>
                            <li><Link href="/contacto" className="hover:text-blue-400 transition-colors">{t("contact")}</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: SERVICIOS / EXPLORAR */}
                    <div>
                        <h3 className="font-bold text-white mb-6 text-sm tracking-widest">{t("services")}</h3>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="/explorar" className="hover:text-blue-400 transition-colors">{t("destinations")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("activities")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("accommodations")}</Link></li>
                            <li><Link href="/rutas" className="hover:text-blue-400 transition-colors">{t("routes")}</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: SOPORTE */}
                    <div>
                        <h3 className="font-bold text-white mb-6 text-sm tracking-widest">{t("support")}</h3>
                        <ul className="space-y-4 text-sm text-slate-400">
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("helpCenter")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("faq")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("terms")}</Link></li>
                            <li><Link href="#" className="hover:text-blue-400 transition-colors">{t("privacy")}</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-center gap-4 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>
                            &copy; {new Date().getFullYear()} RutaNica. {t("rights")}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
