import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddDestinationDialog } from "../mis-destinos/AddDestinationDialog";

export default function QuickActionsPanel({ t, categories }: any) {
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl text-white overflow-hidden relative">
        <div className="absolute -right-10 -bottom-10 opacity-20 rotate-12">
          <PlusCircle className="h-64 w-64" />
        </div>
        <CardHeader>
          <CardTitle className="text-2xl font-black">{t("newDestination")}</CardTitle>
          <CardDescription className="text-blue-100 font-medium">{t("newDestinationDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <AddDestinationDialog
            categories={categories}
            customTrigger={
              <Button className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl font-black px-8">
                {t("publishNow")}
              </Button>
            }
          />
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden border border-slate-100">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" /> {t("partnerTips")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="h-8 w-8 bg-amber-50 rounded-lg flex items-center justify-center text-amber-600 flex-shrink-0">1</div>
            <p className="text-sm text-slate-600 leading-snug">{t("tip1")}</p>
          </div>
          <div className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
            <div className="h-8 w-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 flex-shrink-0">2</div>
            <p className="text-sm text-slate-600 leading-snug">{t("tip2")}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
