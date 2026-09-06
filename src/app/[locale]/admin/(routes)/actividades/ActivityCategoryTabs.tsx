"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Zap, Plus, Layers, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { AssignActivityForm } from "./AssignActivityForm";
import { ActivityActions } from "./ActivityActions";

interface Activity {
  id: number;
  name: string;
  description: string | null;
  _count: { destinations: number };
}

interface CategoryWithActivities {
  id: number;
  name: string;
  description: string | null | undefined;
  activities: Activity[];
}

interface ActivityCatalogItem {
  id: number;
  name: string;
  description: string | null;
}

interface ActivityCategoryTabsProps {
  categoriesWithActivities: CategoryWithActivities[];
  allActivities: ActivityCatalogItem[];
}

export function ActivityCategoryTabs({
  categoriesWithActivities,
  allActivities,
}: ActivityCategoryTabsProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    categoriesWithActivities[0]?.id ?? null
  );
  const [isAssignOpen, setIsAssignOpen] = useState(false);

  const selectedCategory = categoriesWithActivities.find(
    (c) => c.id === selectedCategoryId
  );

  const assignedActivityIds =
    selectedCategory?.activities.map((a) => a.id) ?? [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      {/* Panel izquierdo — Lista de categorías */}
      <div className="space-y-2">
        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest px-1 pb-1">
          Categorías
        </p>
        <div className="space-y-1">
          {categoriesWithActivities.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={cn(
                "w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-200 text-left",
                selectedCategoryId === cat.id
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-orange-500/20"
                  : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 border border-slate-100 dark:border-slate-800"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <FolderOpen
                  className={cn(
                    "h-4 w-4 shrink-0",
                    selectedCategoryId === cat.id
                      ? "text-white/80"
                      : "text-slate-400 dark:text-slate-500"
                  )}
                />
                <span className="truncate">{cat.name}</span>
              </span>
              <Badge
                className={cn(
                  "shrink-0 font-bold px-2 py-0.5 text-xs rounded-full border-none",
                  selectedCategoryId === cat.id
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
                )}
              >
                {cat.activities.length}
              </Badge>
            </button>
          ))}

          {categoriesWithActivities.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm font-medium">
              No hay categorías aún.
            </div>
          )}
        </div>
      </div>

      {/* Panel derecho — Actividades de la categoría seleccionada */}
      <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden">
        <CardHeader className="bg-slate-50/50 dark:bg-slate-800/30 border-b border-slate-100 dark:border-slate-800/50 flex flex-row items-center justify-between py-4 px-6">
          <div>
            <CardTitle className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" />
              {selectedCategory
                ? selectedCategory.name
                : "Selecciona una categoría"}
            </CardTitle>
            {selectedCategory && (
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                {selectedCategory.activities.length} actividad
                {selectedCategory.activities.length !== 1 ? "es" : ""} asignada
                {selectedCategory.activities.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>

          {selectedCategory && (
            <Dialog open={isAssignOpen} onOpenChange={setIsAssignOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold shadow shadow-orange-400/20 gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Asignar
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
                    Asignar actividad
                  </DialogTitle>
                  <DialogDescription className="font-medium text-slate-500 dark:text-slate-400">
                    Agregar actividad a{" "}
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {selectedCategory.name}
                    </span>
                  </DialogDescription>
                </DialogHeader>
                <AssignActivityForm
                  allActivities={allActivities}
                  categoryId={selectedCategory.id}
                  assignedActivityIds={assignedActivityIds}
                  onSuccess={() => setIsAssignOpen(false)}
                />
              </DialogContent>
            </Dialog>
          )}
        </CardHeader>

        <CardContent className="p-0">
          {!selectedCategory ? (
            <div className="py-24 text-center">
              <FolderOpen className="h-14 w-14 text-slate-200 dark:text-slate-800 mx-auto mb-4" />
              <p className="text-slate-400 font-medium">
                Selecciona una categoría para ver sus actividades
              </p>
            </div>
          ) : selectedCategory.activities.length === 0 ? (
            <div className="py-24 text-center">
              <Layers className="h-14 w-14 text-slate-200 dark:text-slate-800 mx-auto mb-4" />
              <p className="text-slate-500 font-bold dark:text-slate-400">
                Sin actividades asignadas
              </p>
              <p className="text-slate-400 text-sm mt-1 font-medium">
                Usa el botón{" "}
                <span className="font-bold">Asignar</span> para vincular
                actividades del catálogo a{" "}
                <span className="font-bold">{selectedCategory.name}</span>
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                  <TableHead className="px-6 py-4 font-bold text-slate-400 w-[70px]">
                    ID
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400">
                    Actividad
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400">
                    Descripción
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-400 text-right">
                    Acción
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedCategory.activities.map((act) => (
                  <TableRow
                    key={act.id}
                    className="border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <TableCell className="px-6 py-4 font-mono text-slate-400 text-xs">
                      #{act.id}
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-500">
                          <Zap className="h-4 w-4" />
                        </div>
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {act.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-4">
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs truncate">
                        {act.description || (
                          <span className="italic text-slate-300 dark:text-slate-600">
                            —
                          </span>
                        )}
                      </p>
                    </TableCell>
                    <TableCell className="px-6 py-4 text-right">
                      <ActivityActions
                        activity={{
                          id: act.id,
                          name: act.name,
                          description: act.description,
                        }}
                        categoryId={selectedCategory.id}
                        mode="category"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
