import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Search, ImageIcon, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AddDestinationDialog } from "./AddDestinationDialog";
import { PartnerDestinationActions } from "./PartnerDestinationActions";
import { getTranslations } from "next-intl/server";
import { getCategories, getMyDestinations } from "../dashboardActions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";

export default async function MisDestinosPage() {
  const t = await getTranslations("Dashboard.destinations");
  const destinations = await getMyDestinations();
  const categories = await getCategories();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
          <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
        </div>

        <AddDestinationDialog categories={categories} />
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder={t("searchPlaceholder")}
            className="pl-10 bg-slate-50 dark:bg-slate-800 border-none rounded-xl h-11 w-full text-slate-900 dark:text-slate-100"
          />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200 dark:border-slate-700 h-11 font-bold text-slate-600 dark:text-slate-300 px-6">
          {t("filter")}
        </Button>
      </div>

      {/* Destinations Table */}
      <Card className="border border-slate-200/80 bg-white text-slate-900 shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 rounded-3xl overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-slate-100/90 border-b border-slate-200/80 dark:bg-slate-900/80 dark:border-slate-800/80">
                <TableRow className="hover:bg-transparent border-slate-200/80 dark:border-slate-800/80">
                  <TableHead className="w-16 px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-center">N°</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Destino / Descripción</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Categoría</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Ubicación</TableHead>
                  <TableHead className="px-6 py-5 font-black text-slate-500 dark:text-slate-400">Precio</TableHead>
                  <TableHead className="w-24 px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {destinations.map((dest, index) => (
                  <TableRow
                    key={dest.id}
                    className="border-b border-slate-200/80 hover:bg-slate-50/80 transition-colors dark:border-slate-900 dark:hover:bg-slate-900/30"
                  >
                    <TableCell className="px-6 py-5 font-black text-slate-500 dark:text-slate-400 text-center">
                      {index + 1}
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="relative h-14 w-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm shrink-0 dark:bg-slate-800 dark:border-slate-800">
                          {dest.image ? (
                            <img
                              src={dest.image}
                              alt={dest.name}
                              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-500">
                              <ImageIcon className="h-6 w-6" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-1 max-w-md">
                          <p className="font-bold text-base text-slate-900 transition-colors hover:text-blue-600 dark:text-slate-100 dark:hover:text-blue-400">
                            {dest.name}
                          </p>
                          <p className="text-xs text-slate-500 line-clamp-1 font-medium leading-relaxed dark:text-slate-400">
                            {dest.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <Badge className="border border-blue-200 bg-blue-100 text-blue-700 font-bold px-3 py-1 rounded-full shadow-sm dark:border-blue-800/40 dark:bg-blue-900/30 dark:text-blue-400">
                        <Tag className="mr-1.5 h-3.5 w-3.5" />
                        {dest.category.name}
                      </Badge>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                        <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                        <span className="text-sm font-medium line-clamp-1">{dest.location}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-6 py-5">
                      <span className="text-sm font-black text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 dark:text-emerald-400 dark:bg-emerald-950/40 dark:border-emerald-900/50">
                        {dest.price || "N/A"}
                      </span>
                    </TableCell>
                    <TableCell className="px-6 py-5 text-right">
                      <PartnerDestinationActions
                        destination={dest}
                        categories={categories}
                      />
                    </TableCell>
                  </TableRow>
                ))}

                {/* Empty State */}
                {destinations.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="py-20 text-center hover:bg-transparent">
                      <div className="max-w-sm mx-auto">
                        <div className="h-20 w-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-slate-200 dark:bg-slate-900/60 dark:border-slate-800">
                          <MapPin className="h-10 w-10 text-slate-400 dark:text-slate-500" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2 dark:text-slate-200">{t("emptyTitle")}</h3>
                        <p className="text-slate-500 mb-8 font-medium dark:text-slate-400">
                          {t("emptyDesc")}
                        </p>
                        <AddDestinationDialog
                          categories={categories}
                          buttonText={t("emptyCta")}
                          className="px-8 bg-blue-600 hover:bg-blue-700 text-white"
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
