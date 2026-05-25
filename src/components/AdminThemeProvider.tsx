"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type AdminTheme = "light" | "dark";

type AdminThemeContextValue = {
  theme: AdminTheme;
  toggleTheme: () => void;
};

const ADMIN_THEME_KEY = "rutanica-admin-theme";

const AdminThemeContext = createContext<AdminThemeContextValue | null>(null);

export function AdminThemeProvider({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [theme, setTheme] = useState<AdminTheme>("dark");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(ADMIN_THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      return;
    }
    // El panel admin usa dark por defecto
    setTheme("dark");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("admin-dark", theme === "dark");

    return () => {
      document.body.classList.remove("admin-dark");
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      window.localStorage.setItem(ADMIN_THEME_KEY, nextTheme);
      return nextTheme;
    });
  };

  return (
    <AdminThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={cn("min-h-screen", theme === "dark" && "dark", className)}>
        {children}
      </div>
    </AdminThemeContext.Provider>
  );
}

export function useAdminTheme() {
  const context = useContext(AdminThemeContext);

  if (!context) {
    throw new Error("useAdminTheme must be used within AdminThemeProvider");
  }

  return context;
}
