import { getActivitiesGroupedByCategory } from "../../actions/actividades/getActivities";
import { getCategory } from "../../actions/categorias/getCategory";
import { Card, CardContent } from "@/components/ui/card";
import {
  Zap,
  Plus,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ActivityForm } from "./ActivityForm";
import { ActivityCategoryTabs } from "./ActivityCategoryTabs";

export default async function AdminActividadesPage() {
  const [categoriesWithActivities, allCategories] = await Promise.all([
    getActivitiesGroupedByCategory(),
    getCategory(),
  ]);

  const plainCategories = allCategories.map((c) => ({ id: c.id, name: c.name }));

  const totalActivities = categoriesWithActivities.reduce(
    (sum, cat) => sum + cat.activities.length,
    0
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-orange-500/20">
              <Zap className="h-5 w-5 text-white" />
            </span>
            Actividades
          </h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium mt-1">
            Gestiona las actividades disponibles por categoría de destino
          </p>
        </div>

        {/* Botón Nueva Actividad */}
        <Dialog>
          <DialogTrigger className="inline-flex shrink-0 items-center justify-center gap-2 text-sm whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 h-9 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-bold shadow-lg shadow-orange-500/20 cursor-pointer">
            <Plus className="h-5 w-5" /> Nueva actividad
          </DialogTrigger>
          <DialogContent className="rounded-3xl border-none shadow-2xl bg-white dark:bg-slate-900">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-slate-900 dark:text-white">
                Crear actividad
              </DialogTitle>
              <DialogDescription className="font-medium text-slate-500 dark:text-slate-400">
                Elige una categoría y agrega una nueva actividad.
              </DialogDescription>
            </DialogHeader>
            <ActivityForm categories={plainCategories} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-none shadow-md bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">Total actividades</p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">{totalActivities}</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Categorías</p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">{categoriesWithActivities.length}</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Con actividades</p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {categoriesWithActivities.filter((c) => c.activities.length > 0).length}
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">Sin actividades</p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {categoriesWithActivities.filter((c) => c.activities.length === 0).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Panel principal con tabs por categoría */}
      <ActivityCategoryTabs
        categoriesWithActivities={categoriesWithActivities.map((cat) => ({
          ...cat,
          activities: cat.activities.map((act) => ({
            ...act,
            description: act.description ?? null,
          })),
        }))}
        allCategories={plainCategories}
      />
    </div>
  );
}
