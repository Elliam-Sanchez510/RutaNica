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
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">{t("title")}</h1>
        <p className="text-zinc-500 dark:text-zinc-400 font-medium">{t("subtitle")}</p>
      </div>

      <Card className="border-none shadow-xl bg-white dark:bg-zinc-900 rounded-[2.5rem] overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50/50 dark:bg-zinc-800/30">
              <TableRow className="hover:bg-transparent border-zinc-100 dark:border-zinc-800">
                <TableHead className="px-6 py-5 font-bold text-zinc-400">{t("headerDestination")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-zinc-400">{t("headerCategory")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-zinc-400">{t("headerOwner")}</TableHead>
                <TableHead className="px-6 py-5 font-bold text-zinc-400 text-right">{t("headerActions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {destinations.map((dest) => (
                <TableRow key={dest.id} className="border-zinc-50 dark:border-zinc-800/50 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-xl overflow-hidden bg-zinc-100 shrink-0">
                        {dest.image ? (
                          <img src={dest.image} alt={dest.name} className="h-full w-full object-cover" />
                        ) : (
                          <div className="flex items-center justify-center h-full text-zinc-300">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900 dark:text-zinc-100">{dest.name}</p>
                        <p className="text-xs text-zinc-500 flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {dest.location}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 border-none font-bold">
                      <TagIcon className="mr-1 h-3 w-3" /> {dest.category.name}
                    </Badge>
                  </TableCell>
                  <TableCell className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-bold text-sm flex items-center gap-1">
                        <User className="h-3 w-3 text-zinc-400" /> {dest.owner?.name || "Sin propietario"}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-medium">{dest.owner?.email || ""}</span>
                    </div>
                  </TableCell>
                  <TableCell className="px-6 py-4 text-right">
                    <AdminDestinationActions id={dest.id} name={dest.name} />
                  </TableCell>
                </TableRow>
              ))}
              {destinations.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="py-20 text-center text-zinc-400 italic">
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
