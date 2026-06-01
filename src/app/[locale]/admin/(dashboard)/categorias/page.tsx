import { getCategory } from "../../actions/categorias/getCategory";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tag,
  Plus,
  Layers,
  Info
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { CategoryForm } from "./CategoryForm";
import { CategoryActions } from "./CategoryActions";
import { getTranslations } from "next-intl/server";

export default async function AdminCategoriasPage() {
  const t = await getTranslations("Admin.categories");
  const categories = await getCategory();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">{t("title")}</h1>
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">{t("subtitle")}</p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow-lg shadow-emerald-600/20 px-6">
              <Plus className="mr-2 h-5 w-5" /> {t("newCategory")}
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl border-none shadow-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-zinc-900">{t("addDialogTitle")}</DialogTitle>
              <DialogDescription className="font-medium text-slate-500">
                {t("addDialogDesc")}
              </DialogDescription>
            </DialogHeader>
            <CategoryForm />
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden">
            <CardHeader className="bg-zinc-50/50 dark:bg-zinc-800/30 border-b border-zinc-100 dark:border-zinc-800/50">
              <CardTitle className="text-xl font-bold">{t("tableTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-zinc-100 dark:border-zinc-800">
                    <TableHead className="px-6 py-4 font-bold text-zinc-400">{t("headerName")}</TableHead>
                    <TableHead className="px-6 py-4 font-bold text-zinc-400 text-center">Solo Admins</TableHead>
                    <TableHead className="px-6 py-4 font-bold text-zinc-400 text-center">{t("headerDestinations")}</TableHead>
                    <TableHead className="px-6 py-4 font-bold text-zinc-400 text-right">{t("headerActions")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((cat) => (
                    <TableRow key={cat.id} className="border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                      <TableCell className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                            <Tag className="h-4 w-4" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-zinc-900 dark:text-zinc-100">{cat.name}</span>
                            <span className="text-[10px] text-zinc-500 font-medium">
                              {cat.type === 'PLACE' ? 'Lugar Turístico' : cat.type === 'BUSINESS' ? 'Negocio' : 'Experiencia'}
                            </span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-center">
                        <Badge variant={cat.adminOnly ? "default" : "secondary"} className={cat.adminOnly ? "bg-red-100 text-red-700 hover:bg-red-100 border-none font-bold px-3" : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-bold px-3"}>
                          {cat.adminOnly ? "Sí" : "No"}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-center">
                        <Badge variant="secondary" className="bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-bold px-3">
                          {cat._count.destinations}
                        </Badge>
                      </TableCell>
                      <TableCell className="px-6 py-4 text-right">
                        <CategoryActions category={{ id: cat.id, name: cat.name, type: cat.type, adminOnly: cat.adminOnly }} />
                      </TableCell>
                    </TableRow>
                  ))}
                  {categories.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={3} className="py-20 text-center">
                        <Layers className="h-12 w-12 text-zinc-200 mx-auto mb-4" />
                        <p className="text-zinc-500 font-medium">{t("empty")}</p>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm bg-blue-600 text-white rounded-3xl overflow-hidden relative">
            <div className="absolute -right-6 -bottom-6 opacity-20">
              <Info className="h-32 w-32" />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-bold">{t("infoCardTitle")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-blue-100 leading-relaxed font-medium">
                {t("infoCardDesc")}
              </p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800/50">
            <CardHeader>
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-400">{t("suggestedTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {["Playas", "Volcanes", "Ciudades Coloniales", "Hostales", "Restaurantes", "Ecoturismo"].map((sug) => (
                <div key={sug} className="flex items-center gap-2 text-sm text-zinc-500 font-medium p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {sug}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
