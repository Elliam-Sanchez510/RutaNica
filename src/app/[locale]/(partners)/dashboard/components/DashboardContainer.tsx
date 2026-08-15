"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { DashboardSidebar } from "./DashboardSidebar";

interface Category {
  id: number;
  name: string;
}

export function DashboardContainer({
  categories,
  header,
  children,
}: {
  categories: Category[];
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  const [isPinned, setIsPinned] = useState(false);

  // Restore pin state from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("sidebar-pinned");
    if (saved === "true") setIsPinned(true);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50/50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <DashboardSidebar
        categories={categories}
        isPinned={isPinned}
        setIsPinned={setIsPinned}
      />
      {/* Spacer that matches the sidebar width */}
      <div
        className={cn(
          "shrink-0 transition-all duration-300 ease-in-out",
          isPinned ? "w-60" : "w-[68px]"
        )}
      />
      <main className="flex-1 flex flex-col min-w-0">
        {header}
        <div className="flex-1 p-8 lg:p-10">
          <div className="max-w-6xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
