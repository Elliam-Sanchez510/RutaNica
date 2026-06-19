"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { ExternalLink, Loader2, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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

  const handleDelete = async () => {
    setIsDeleting(true);

    try {
      await deleteDestination(destination.id);
      toast.success(t("deleteSuccess"));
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
      <div className="flex items-center gap-2">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50"
        >
          <Link href={`/destinos/${destination.id}`}>
            <ExternalLink className="h-4 w-4" />
          </Link>
        </Button>

        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              className="rounded-xl font-bold text-xs bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white transition-all"
            >
              <Pencil className="h-3.5 w-3.5" /> {t("editButton")}
            </Button>
          </DialogTrigger>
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

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              disabled={isDeleting}
              className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50"
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-3xl border-none shadow-2xl p-8 max-w-md">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-black text-2xl text-slate-900">{t("deleteTitle")}</AlertDialogTitle>
              <AlertDialogDescription className="font-medium text-slate-500 text-base">
                {t("deleteDesc", { name: destination.name })}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter className="mt-6 gap-3">
              <AlertDialogCancel className="rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-600 border-none m-0">{t("deleteCancel")}</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="rounded-xl font-bold bg-red-600 hover:bg-red-700 text-white m-0">
                {t("deleteConfirm")}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  );
}
