"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus, PlusCircle } from "lucide-react";
import { DestinationForm } from "./DestinationForm";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface Category {
  id: number;
  name: string;
}

export function AddDestinationDialog({
  categories,
  buttonText,
  className,
  triggerLabel,
  withIcon
}: {
  categories: Category[];
  buttonText?: string;
  className?: string;
  triggerLabel?: string;
  withIcon?: boolean;
}) {
  const t = useTranslations("Dashboard.destinations");
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerLabel !== undefined ? (
          <button
            type="button"
            className={cn(
              withIcon
                ? "flex items-center gap-3 w-full px-4 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md shadow-blue-500/20 hover:bg-blue-700 transition-all active:scale-95 group"
                : "inline-flex items-center justify-center gap-2 whitespace-nowrap h-11 bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-black px-8 shadow-sm transition-all active:scale-95 cursor-pointer",
              className
            )}
          >
            {withIcon && (
              <PlusCircle className="h-5 w-5 transition-transform group-hover:rotate-90" />
            )}
            {triggerLabel}
          </button>
        ) : (
          <Button className={cn("bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-600/20 px-6 h-12", className)}>
            <Plus className="mr-2 h-5 w-5" /> {buttonText || t("addButton")}
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl sm:rounded-3xl border-none shadow-2xl p-0">
        <div className="overflow-y-auto max-h-[90vh] p-6 sm:p-8">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-slate-900">{t("addDialogTitle")}</DialogTitle>
            <DialogDescription className="font-medium text-slate-500">
              {t("addDialogDesc")}
            </DialogDescription>
          </DialogHeader>
          <DestinationForm
            categories={categories}
            onSuccess={() => setOpen(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}