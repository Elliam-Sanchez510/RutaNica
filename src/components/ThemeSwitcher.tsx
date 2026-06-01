"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useUserTheme } from "@/components/UserThemeProvider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslations } from "next-intl";

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useUserTheme();
  const t = useTranslations("Settings.appearance");

  return (
    <Select value={theme} onValueChange={(val) => {
      if (val !== theme) {
        toggleTheme();
      }
    }}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder={t("theme")} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4" />
            <span>{t("light")}</span>
          </div>
        </SelectItem>
        <SelectItem value="dark">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4" />
            <span>{t("dark")}</span>
          </div>
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
