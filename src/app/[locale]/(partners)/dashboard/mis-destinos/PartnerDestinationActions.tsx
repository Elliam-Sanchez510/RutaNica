"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, Pencil, Trash2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { deleteDestination } from "../dashboardActions";
import { DestinationForm } from "./DestinationForm";
import { useTranslations } from "next-intl";

interface Category {
  id: number;
  name: string;
}

interface Destination {
  id: number;
  name: string;
  location: string;
  description: string;
  price: string | null;
  image: string | null;
  categoryId: number;
  latitude: number | null;
  longitude: number | null;
}

export function PartnerDestinationActions({
  destination,
  categories,
}: {
  destination: Destination;
  categories: Category[];
}) {
  const t = useTranslations("Dashboard.destinations");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deleteDestination(destination.id);
      toast.success(t("deleteSuccess"));
      setIsDeleteOpen(false);
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : t("deleteError")
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="flex items-center justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-9 w-9 p-0 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-full transition-all focus-visible:ring-slate-700"
            >
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-48 bg-slate-900 border-slate-800/80 text-slate-100 rounded-2xl shadow-xl p-1.5 animate-in fade-in-50 slide-in-from-top-1"
          >
            <DropdownMenuItem asChild>
              <Link
                href={`/destinos/${destination.id}`}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold text-slate-300 hover:text-white focus:bg-slate-800/60 focus:text-white transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-slate-400" />
                <span>Ver público</span>
              </Link>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setIsEditOpen(true)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold text-slate-300 hover:text-white focus:bg-slate-800/60 focus:text-white transition-colors"
            >
              <Pencil className="h-4 w-4 text-slate-400" />
              <span>{t("editButton")}</span>
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => setIsDeleteOpen(true)}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-pointer text-sm font-semibold text-red-400 hover:text-red-300 focus:bg-red-950/40 focus:text-red-300 transition-colors"
            >
              <Trash2 className="h-4 w-4 text-red-400/80" />
              <span>Eliminar</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl sm:rounded-3xl border-none shadow-2xl p-0">
          <div className="overflow-y-auto max-h-[90vh] p-6 sm:p-8">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-slate-900">
                {t("editTitle")}
              </DialogTitle>
              <DialogDescription className="font-medium text-slate-500">
                {t("editDesc")}
              </DialogDescription>
            </DialogHeader>

            <DestinationForm
              categories={categories}
              destinationId={destination.id}
              submitLabel={t("form.submitUpdate")}
              initialValues={{
                name: destination.name,
                location: destination.location,
                description: destination.description,
                price: destination.price ?? "",
                categoryId: String(destination.categoryId),
                image: destination.image || "",
                latitude: destination.latitude,
                longitude: destination.longitude,
              }}
              onSuccess={() => setIsEditOpen(false)}
            />
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent className="rounded-3xl border-none shadow-2xl p-8 max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-black text-2xl text-slate-900">{t("deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription className="font-medium text-slate-500 text-base">
              {t("deleteDesc", { name: destination.name })}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 gap-3">
            <AlertDialogCancel className="rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 border-none m-0">{t("deleteCancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white m-0" disabled={isDeleting}>
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              {t("deleteConfirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
