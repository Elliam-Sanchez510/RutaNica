"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink, Loader2 } from "lucide-react";
import { deleteDestination } from "../../actions/destinos/deleteDestination";
import { toast } from "sonner";

export function AdminDestinationActions({ id, name }: { id: number, name: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`¿Estás seguro de eliminar el destino "${name}"? Esta acción no se puede deshacer.`)) return;
    
    setIsDeleting(true);
    try {
      await deleteDestination(id);
      toast.success("Destino eliminado correctamente");
    } catch (error) {
      console.error(error);
      toast.error("Error al eliminar el destino");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-zinc-400 hover:text-blue-600 hover:bg-blue-50">
        <ExternalLink className="h-4 w-4" />
      </Button>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={handleDelete}
        disabled={isDeleting}
        className="h-9 w-9 rounded-full text-zinc-400 hover:text-red-600 hover:bg-red-50"
      >
        {isDeleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
      </Button>
    </div>
  );
}
