import { getMyDestinations, getCategories } from "../actions/dashboardActions";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription 
} from "@/components/ui/card";
import { 
  Plus, 
  MapPin, 
  Tag, 
  Trash2, 
  ExternalLink,
  Search,
  MoreVertical,
  ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { DestinationForm } from "./DestinationForm";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { AddDestinationDialog } from "./AddDestinationDialog";

export default async function MisDestinosPage() {
  const destinations = await getMyDestinations();
  const categories = await getCategories();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Mis Destinos</h1>
          <p className="text-slate-500 font-medium">Gestiona los lugares y servicios que ofreces a los turistas.</p>
        </div>
        
        <AddDestinationDialog categories={categories} />
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Buscar en mis destinos..." 
            className="pl-10 bg-slate-50 border-none rounded-xl h-11 w-full"
          />
        </div>
        <Button variant="outline" className="rounded-xl border-slate-200 h-11 font-bold text-slate-600 px-6">
          Filtrar
        </Button>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinations.map((dest) => (
          <Card key={dest.id} className="group border-none shadow-sm bg-white rounded-[2rem] overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1 border border-slate-100">
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              {dest.image ? (
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-slate-300">
                  <ImageIcon className="h-12 w-12" />
                </div>
              )}
              <div className="absolute top-4 left-4">
                <Badge className="bg-white/90 backdrop-blur-md text-blue-600 hover:bg-white border-none font-bold px-3 py-1 rounded-full shadow-sm">
                  {dest.category.name}
                </Badge>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">{dest.name}</h3>
                <span className="text-sm font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">{dest.price}</span>
              </div>
              
              <div className="flex items-center gap-1.5 text-slate-500 mb-4">
                <MapPin className="h-4 w-4 text-red-400" />
                <span className="text-xs font-medium line-clamp-1">{dest.location}</span>
              </div>

              <p className="text-slate-600 text-sm line-clamp-2 mb-6 font-medium leading-relaxed">
                {dest.description}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-slate-400 hover:text-blue-600 hover:bg-blue-50">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-slate-400 hover:text-red-600 hover:bg-red-50">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="secondary" className="rounded-xl font-bold text-xs bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white transition-all">
                  Editar Detalle
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Empty State */}
        {destinations.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No has publicado destinos todavía</h3>
            <p className="text-slate-500 max-w-sm mx-auto mb-8 font-medium">
              Comienza a promocionar tu negocio turístico publicando tu primer destino.
            </p>
            <AddDestinationDialog 
              categories={categories} 
              buttonText="Publicar Mi Primer Destino"
              className="px-8"
            />
          </div>
        )}
      </div>
    </div>
  );
}
