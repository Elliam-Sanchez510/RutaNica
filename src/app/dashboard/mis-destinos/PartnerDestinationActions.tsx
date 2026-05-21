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
import { deleteDestination } from "../actions/dashboardActions";
import { DestinationForm } from "./DestinationForm";

interface Category {
  id: number;
  name: string;
}

interface Destination {
  id: number;
  name: string;
  location: string;
  description: string;
  price: string;
  image: string | null;
  categoryId: number;
}

export function PartnerDestinationActions({
  destination,
  categories,
}: {
  destination: Destination;
  categories: Category[];
}) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleDelete = async () => {
    if (
      !confirm(
        `¿Estas seguro de eliminar el destino "${destination.name}"? Esta accion no se puede deshacer.`
      )
    ) {
      return;
    }

    setIsDeleting(true);

    try {
      await deleteDestination(destination.id);
      toast.success("Destino eliminado correctamente.");
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Error al eliminar el destino."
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
              <Pencil className="h-3.5 w-3.5" /> Editar Detalle
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden rounded-3xl sm:rounded-3xl border-none shadow-2xl p-0">
            <div className="overflow-y-auto max-h-[90vh] p-6 sm:p-8">
              <DialogHeader>
                <DialogTitle className="text-2xl font-black text-slate-900">
                  Editar Destino
                </DialogTitle>
                <DialogDescription className="font-medium text-slate-500">
                  Actualiza la informacion para mantener tu publicacion al dia.
                </DialogDescription>
              </DialogHeader>

              <DestinationForm
                categories={categories}
                destinationId={destination.id}
                submitLabel="Guardar Cambios"
                initialValues={{
                  name: destination.name,
                  location: destination.location,
                  description: destination.description,
                  price: destination.price,
                  categoryId: String(destination.categoryId),
                  image: destination.image || "",
                }}
                onSuccess={() => setIsEditOpen(false)}
              />
            </div>
          </DialogContent>
        </Dialog>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          disabled={isDeleting}
          className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50"
        >
          {isDeleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Trash2 className="h-4 w-4" />
          )}
        </Button>
      </div>
    </>
  );
}
