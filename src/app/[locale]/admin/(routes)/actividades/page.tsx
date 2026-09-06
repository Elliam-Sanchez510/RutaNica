import {
  getActivitiesGroupedByCategory,
  getAllActivities,
} from "../../actions/actividades/getActivities";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Zap, Plus, ListFilter } from "lucide-react";
import Link from "next/link";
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
import { ActivityActions } from "./ActivityActions";

export default async function AdminActividadesPage({
  searchParams,
}: {
  searchParams?: Promise<{ view?: string }> | { view?: string };
}) {
  const [categoriesWithActivities, allActivities, resolvedSearchParams] = await Promise.all([
    getActivitiesGroupedByCategory(),
    getAllActivities(),
    Promise.resolve(searchParams ?? {}),
  ]);

  const totalAssigned = categoriesWithActivities.reduce(
    (sum, cat) => sum + cat.activities.length,
    0
  );

  const isCatalogView = resolvedSearchParams.view === "catalog";

  if (isCatalogView) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">
              Catálogo global
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">
              Actividades
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/actividades"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white px-4 py-2 text-sm font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>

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
                    Agrega una nueva actividad al catálogo global. Después podrás
                    asignarla a una o varias categorías.
                  </DialogDescription>
                </DialogHeader>
                <ActivityForm />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-800/60">
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Catálogo de actividades
            </h3>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200 bg-slate-50 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:bg-slate-800/60">
                  <TableHead className="px-6 py-4 font-bold text-slate-500 dark:text-slate-300">
                    Actividad
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-500 dark:text-slate-300">
                    Descripción
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-500 dark:text-slate-300 text-center">
                    Categorías
                  </TableHead>
                  <TableHead className="px-6 py-4 font-bold text-slate-500 dark:text-slate-300 text-right">
                    Acciones
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allActivities.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="py-12 text-center text-slate-500 dark:text-slate-400">
                      No hay actividades registradas en el catálogo.
                    </TableCell>
                  </TableRow>
                ) : (
                  allActivities.map((activity) => (
                    <TableRow
                      key={activity.id}
                      className="border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                    >
                      <TableCell className="px-6 py-4 font-bold text-slate-900 dark:text-slate-100">
                        {activity.name}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                        {activity.description || "—"}
                      </TableCell>
                      <TableCell className="px-6 py-4 text-center">
                        <Badge className="bg-slate-100 px-3 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {activity._count.categoryActivities}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <ActivityActions
                          activity={{
                            id: activity.id,
                            name: activity.name,
                            description: activity.description,
                          }}
                          mode="catalog"
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    );
  }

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
            Gestiona el catálogo global de actividades y asígnalas a categorías
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="?view=catalog"
            className="inline-flex shrink-0 items-center justify-center gap-2 text-sm whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 h-9 px-5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 rounded-xl font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ListFilter className="h-4 w-4" />
            Catálogo de actividades
          </Link>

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
                  Agrega una nueva actividad al catálogo global. Después podrás
                  asignarla a una o varias categorías.
                </DialogDescription>
              </DialogHeader>
              <ActivityForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="border-none shadow-md bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest">
              Catálogo global
            </p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {allActivities.length}
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Categorías
            </p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {categoriesWithActivities.length}
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
              Asignaciones
            </p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {totalAssigned}
            </p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/20 rounded-2xl">
          <CardContent className="p-5">
            <p className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-widest">
              Sin asignar
            </p>
            <p className="text-4xl font-black text-slate-900 dark:text-white mt-1">
              {categoriesWithActivities.filter((c) => c.activities.length === 0)
                .length}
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
        allActivities={allActivities.map((a) => ({
          id: a.id,
          name: a.name,
          description: a.description ?? null,
        }))}
      />
    </div>
  );
}
