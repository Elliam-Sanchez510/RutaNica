"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  MapPin,
  CalendarCheck,
  Settings,
  Home,
  ChevronRight,
  MessageSquareText,
  Pin,
  PinOff,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AddDestinationDialog } from "../mis-destinos/AddDestinationDialog";
import { cn } from "@/lib/utils";

interface Category {
  id: number;
  name: string;
}

export function DashboardSidebar({
  categories,
  isPinned,
  setIsPinned,
}: {
  categories: Category[];
  isPinned: boolean;
  setIsPinned: (pinned: boolean) => void;
}) {
  const t = useTranslations("Dashboard");
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);

  // Sidebar is "open" when hovered OR pinned
  const isOpen = isPinned || isHovered;

  const togglePin = () => {
    const next = !isPinned;
    setIsPinned(next);
    localStorage.setItem("sidebar-pinned", String(next));
  };

  const navLinks = [
    { href: "/dashboard", icon: <Home className="h-5 w-5" />, label: t("nav.home") },
    { href: "/dashboard/mis-destinos", icon: <MapPin className="h-5 w-5" />, label: t("nav.destinations") },
    { href: "/dashboard/mis-reservas", icon: <CalendarCheck className="h-5 w-5" />, label: t("nav.reservations") },
    { href: "/dashboard/testimoniales", icon: <MessageSquareText className="h-5 w-5" />, label: "Testimoniales" },
    { href: "/dashboard/configuracion", icon: <Settings className="h-5 w-5" />, label: t("nav.settings") },
  ];

  const isLinkActive = (href: string) => {
    const cleanedPath = pathname.replace(/^\/[a-z]{2}(?=\/|$)/, "");
    if (href === "/dashboard") return cleanedPath === "/dashboard";
    return cleanedPath.startsWith(href);
  };

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800",
        "flex-shrink-0 flex flex-col fixed inset-y-0 left-0 z-50",
        "transition-all duration-300 ease-in-out overflow-hidden",
        "shadow-[4px_0_24px_rgba(0,0,0,0.05)]",
        isOpen ? "w-60" : "w-[68px]"
      )}
    >
      {/* Brand Header */}
      <div className="flex items-center px-3.5 py-5 border-b border-slate-100 dark:border-slate-800/50 h-[72px]">
        <Link href="/dashboard" className="flex items-center gap-3 group min-w-0">
          <div className="h-9 w-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 transition-all duration-300 group-hover:scale-105 shrink-0">
            <LayoutDashboard className="h-[18px] w-[18px]" />
          </div>
          <div
            className={cn(
              "flex flex-col overflow-hidden transition-all duration-300 ease-in-out",
              isOpen ? "opacity-100 w-[130px]" : "opacity-0 w-0"
            )}
          >
            <span className="font-black text-base tracking-tight leading-none text-slate-900 dark:text-white whitespace-nowrap">
              {t("nav.brand")}
            </span>
            <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-[0.15em] mt-0.5 whitespace-nowrap">
              {t("nav.brandSub")}
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-2.5">
        {/* Section label */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "opacity-100 max-h-8 mb-1" : "opacity-0 max-h-0 mb-0"
          )}
        >
          <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 pb-2.5 whitespace-nowrap">
            {t("nav.section")}
          </p>
        </div>

        <nav className="space-y-0.5 relative">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative flex items-center rounded-xl font-semibold text-sm transition-all duration-200 group py-2.5 px-2.5 gap-2.5",
                  active
                    ? "bg-slate-100 dark:bg-slate-800/70 text-slate-900 dark:text-slate-100"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-800 dark:hover:text-slate-200"
                )}
              >
                {/* Active indicator bar on the left */}
                {active && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-blue-500 dark:bg-blue-400 rounded-r-full" />
                )}
                <div
                  className={cn(
                    "shrink-0 transition-colors duration-200",
                    active
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300"
                  )}
                >
                  {link.icon}
                </div>
                <span
                  className={cn(
                    "whitespace-nowrap transition-all duration-300 ease-in-out leading-none",
                    isOpen ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"
                  )}
                >
                  {link.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Quick Actions - visible only when open */}
        <div
          className={cn(
            "mt-4 transition-all duration-300 ease-in-out overflow-hidden",
            isOpen ? "opacity-100 max-h-24" : "opacity-0 max-h-0"
          )}
        >
          <p className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest px-3 pb-2.5 whitespace-nowrap">
            {t("nav.quickActions")}
          </p>
          <AddDestinationDialog
            categories={categories}
            triggerLabel={t("nav.publishNew")}
            withIcon
            className="w-full justify-start text-left"
          />
        </div>

        {/* Quick action icon - visible only when collapsed */}
        <div
          className={cn(
            "mt-4 flex justify-center transition-all duration-300 ease-in-out overflow-hidden",
            !isOpen ? "opacity-100 max-h-16" : "opacity-0 max-h-0"
          )}
        >
          <AddDestinationDialog
            categories={categories}
            triggerLabel=""
            withIcon
            className="h-9 w-9 p-0 flex items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
          />
        </div>
      </div>

      {/* Footer: Back to site + Pin button */}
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

        {/* Pin / Anchor button */}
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
          {isPinned ? (
            <PinOff className="h-4 w-4 shrink-0" />
          ) : (
            <Pin className="h-4 w-4 shrink-0" />
          )}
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
  );
}
