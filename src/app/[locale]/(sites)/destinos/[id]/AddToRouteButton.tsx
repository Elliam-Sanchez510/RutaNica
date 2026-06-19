"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Map, Plus } from "lucide-react";
import { getUserRoutes } from "../../actions/rutas/getUserRoutes";
import { createRoute } from "../../actions/rutas/createRoute";
import { addDestinationToRoute } from "../../actions/destinos/addDestinationToRoute";
import { Input } from "@/components/ui/input";

interface Route {
    id: number;
    name: string;
}

export function AddToRouteButton({ destinationId }: { destinationId: number }) {
    const [routes, setRoutes] = useState<Route[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const [newRouteName, setNewRouteName] = useState("");
    const [loadingRouteId, setLoadingRouteId] = useState<number | null>(null);

    useEffect(() => {
        if (isOpen) {
            getUserRoutes().then(setRoutes);
        }
    }, [isOpen]);

    const handleCreateRoute = async () => {
        if (!newRouteName.trim()) return;
        setIsCreating(true);
        const formData = new FormData();
        formData.append("name", newRouteName);
        formData.append("destinationId", destinationId.toString());

        const res = await createRoute(formData);
        setIsCreating(false);
        if (res.success) {
            setIsOpen(false);
            setNewRouteName("");
            alert("Destino añadido a la nueva ruta!");
        } else {
            alert(res.error || "Error al crear la ruta");
        }
    };

    const handleAddToRoute = async (routeId: number) => {
        setLoadingRouteId(routeId);
        const res = await addDestinationToRoute(routeId, destinationId);
        setLoadingRouteId(null);
        if (res.success) {
            setIsOpen(false);
            alert("Añadido a la ruta correctamente!");
        } else {
            alert(res.error || "Error al añadir a la ruta");
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50 hover:text-blue-700 h-14 rounded-2xl font-bold">
                    <Map className="mr-2 h-5 w-5" />
                    Añadir a Ruta
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Añadir a mi Ruta</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <h4 className="text-sm font-bold text-slate-700">Crear nueva ruta</h4>
                        <div className="flex gap-2">
                            <Input 
                                placeholder="Ej. Viaje a Granada" 
                                value={newRouteName}
                                onChange={(e) => setNewRouteName(e.target.value)}
                            />
                            <Button onClick={handleCreateRoute} disabled={isCreating || !newRouteName.trim()} className="bg-blue-600 hover:bg-blue-700">
                                {isCreating ? "..." : <Plus className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>

                    {routes.length > 0 && (
                        <div className="space-y-2 pt-4 border-t">
                            <h4 className="text-sm font-bold text-slate-700">Mis Rutas existentes</h4>
                            <div className="grid gap-2 max-h-48 overflow-y-auto pr-2">
                                {routes.map(route => (
                                    <Button
                                        key={route.id}
                                        variant="outline"
                                        className="justify-start w-full text-left font-medium"
                                        onClick={() => handleAddToRoute(route.id)}
                                        disabled={loadingRouteId === route.id}
                                    >
                                        <Map className="mr-2 h-4 w-4 text-slate-400" />
                                        {route.name}
                                        {loadingRouteId === route.id && <span className="ml-auto text-xs">Añadiendo...</span>}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}
