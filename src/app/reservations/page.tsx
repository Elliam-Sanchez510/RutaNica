"use client";

import { useEffect, useState } from "react";
import { getMyReservations } from "@/app/(sites)/actions/getMyReservations";
import { deleteReservation } from "@/app/actions/deleteReservation";
import { editReservation } from "@/app/actions/editReservation";
import { Calendar, Users, MapPin, Trash2, } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";
import { EditReservationModal } from "@/app/(sites)/explorar/EditReservationModal";


export default function ReservacionesPage() {
    const [reservations, setReservations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [openDeleteModalId, setOpenDeleteModalId] = useState<number | null>(null);
    const [openEditModalId, setOpenEditModalId] = useState<number | null>(null);
    const [editData, setEditData] = useState<any>({});

    useEffect(() => {
        async function fetchReservations() {
            try {
                const data = await getMyReservations();
                setReservations(data);
            } catch (err: any) {
                setError(err.message || "Error al obtener las reservaciones");
            } finally {
                setLoading(false);
            }
        }
        fetchReservations();
    }, []);

    const handleDelete = async (id: number) => {
        setDeletingId(id);
        try {
            await deleteReservation(id);
            setReservations(reservations.filter((res) => res.id !== id));
            setOpenDeleteModalId(null);
        } catch (err: any) {
            alert(err.message || "Error al eliminar la reservación");
        } finally {
            setDeletingId(null);
        }
    };

    const handleEditOpen = (res: any) => {
        setOpenEditModalId(res.id);
        setEditData({
            destination: res.destination,
            startDate: new Date(res.startDate).toISOString().slice(0, 10),
            endDate: new Date(res.endDate).toISOString().slice(0, 10),
            guests: res.guests,
            userName: res.userName || "",
            userEmail: res.userEmail || "",
            status: res.status,
        });
    };

    const handleEditSave = async (id: number) => {
        try {
            const updated = await editReservation({ id, ...editData });
            setReservations(reservations.map((res) => (res.id === id ? updated : res)));
            setOpenEditModalId(null);
        } catch (err: any) {
            alert(err.message || "Error al actualizar la reservación");
        }
    };

    if (loading)
        return (
            <p className="text-center mt-20 text-gray-600 text-lg font-medium">
                Cargando reservaciones...
            </p>
        );
    if (error)
        return (
            <p className="text-center mt-20 text-red-500 text-lg font-medium">
                {error}
            </p>
        );
    if (reservations.length === 0)
        return (
            <p className="text-center mt-20 text-gray-500 text-lg font-medium">
                No hay reservaciones disponibles.
            </p>
        );

    return (
        <div className="max-w-7xl mx-auto mt-10 px-4">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Mis Reservaciones</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {reservations.map((res) => (
                    <div
                        key={res.id}
                        className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col justify-between border border-gray-200"
                    >
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{res.destination?.name || "Destino"}</h3>
                            <div className="text-gray-600 mb-2">
                                <p>
                                    <strong>Usuario:</strong> {res.userName || "No registrado"}
                                </p>
                                <p>
                                    <strong>Correo:</strong> {res.userEmail || "No registrado"}
                                </p>
                            </div>

                            <div className="flex items-center gap-4 text-gray-600 text-sm mb-2">
                                <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(res.startDate).toLocaleDateString()} -{" "}
                                    {new Date(res.endDate).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Users className="h-4 w-4" />
                                    {res.guests} participantes
                                </div>
                            </div>

                            {res.destination && (
                                <div className="flex items-center gap-1 text-gray-600 text-sm mb-3">
                                    <MapPin className="h-4 w-4" />
                                    {res.destination.location}
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-between mt-4 gap-2">
                            <Badge
                                variant={res.status === "Pendiente" ? "secondary" : "default"}
                                className="px-3 py-1 text-sm font-medium"
                            >
                                {res.status}
                            </Badge>

                            <EditReservationModal
                                reservation={res}
                                onUpdated={(updated) => setReservations(reservations.map(r => r.id === updated.id ? updated : r))}
                            />


                            {/* Botón Eliminar */}
                            <Button
                                size="sm"
                                variant="destructive"
                                className="flex items-center gap-1"
                                onClick={() => setOpenDeleteModalId(res.id)}
                            >
                                <Trash2 className="h-4 w-4" /> Eliminar
                            </Button>

                            {/* Modal de eliminación */}
                            <Dialog
                                open={openDeleteModalId === res.id}
                                onOpenChange={(open) => !open && setOpenDeleteModalId(null)}
                            >
                                <DialogContent className="sm:max-w-md">
                                    <DialogHeader>
                                        <DialogTitle>Confirmar Eliminación</DialogTitle>
                                    </DialogHeader>
                                    <p className="my-4">
                                        ¿Estás seguro de eliminar la reservación de <strong>{res.destination?.name || "este destino"}</strong>?
                                    </p>
                                    <DialogFooter className="flex justify-end gap-2">
                                        <DialogClose asChild>
                                            <Button variant="outline">Cancelar</Button>
                                        </DialogClose>
                                        <Button
                                            variant="destructive"
                                            onClick={() => handleDelete(res.id)}
                                            disabled={deletingId === res.id}
                                        >
                                            {deletingId === res.id ? "Eliminando..." : "Eliminar"}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>


                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
