import { getDestinations } from "../../actions/destinos/getDestinations";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  MapPin,
  User,
  Tag as TagIcon,
  ImageIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AdminDestinationActions } from "./AdminDestinationActions";
import { getTranslations } from "next-intl/server";

export default async function AdminDestinosPage() {
  const t = await getTranslations("Admin.destinations");
  const destinations = await getDestinations();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{t("title")}</h1>
        <p className="text-slate-500 dark:text-slate-400 font-medium">{t("subtitle")}</p>
      </div>

      <Card className="border-none shadow-xl bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/50 dark:bg-slate-800/30">
              <TableRow className="hover:bg-transparent border-slate-100 dark:border-slate-800">
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerDestination")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerCategory")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400">{t("headerOwner")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-slate-400 text-right">{t("headerActions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {destinations.map((dest) => (
                <TableRow key={dest.id} className="border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
                        {dest.image ? (
                          <img src={dest.image} alt={dest.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex items-center justify-center h-full text-slate-300 dark:text-slate-600">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 dark:text-slate-100">{dest.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-blue-600" /> {dest.location}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 border-none font-bold">
                      <TagIcon className="mr-1 h-3 w-3" /> {dest.category.name}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm flex items-center gap-1 text-slate-800 dark:text-slate-200">
                        <User className="h-3 w-3 text-slate-400" /> {dest.owner?.name || "Sin propietario"}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">{dest.owner?.email || ""}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <AdminDestinationActions id={dest.id} name={dest.name} />
                  </TableCell>
                </TableRow>
              ))}
              {destinations.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center text-slate-400 italic">
                    {t("empty")}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
