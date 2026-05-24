"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type UserTheme = "light" | "dark";

type UserThemeContextValue = {
  theme: UserTheme;
  toggleTheme: () => void;
};

const USER_THEME_KEY = "rutanica-user-theme";

const UserThemeContext = createContext<UserThemeContextValue | null>(null);

export function UserThemeProvider({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [theme, setTheme] = useState<UserTheme>("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(USER_THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      return;
    }

    if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("user-theme-dark", theme === "dark");

    return () => {
      document.body.classList.remove("dark", "user-theme-dark");
    };
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      window.localStorage.setItem(USER_THEME_KEY, nextTheme);
      return nextTheme;
    });
  };

  return (
    <UserThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={cn("user-theme-root min-h-screen", theme === "dark" && "dark", className)}>
        {children}
      </div>
    </UserThemeContext.Provider>
  );
}

export function useUserTheme() {
  const context = useContext(UserThemeContext);

  if (!context) {
    throw new Error("useUserTheme must be used within UserThemeProvider");
  }

  return context;
}
