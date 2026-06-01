"use client";

import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { editReservation } from "@/app/actions/editReservation"; // Server Action

interface EditReservationModalProps {
    reservation: any;
    onUpdated: (updated: any) => void;
}

export function EditReservationModal({ reservation, onUpdated }: EditReservationModalProps) {
    const [open, setOpen] = useState(false);
    const [editData, setEditData] = useState<any>({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (reservation) {
            setEditData({
                destination: reservation.destination,
                userName: reservation.userName || "",
                userEmail: reservation.userEmail || "",
                startDate: new Date(reservation.startDate).toISOString().slice(0, 10),
                endDate: new Date(reservation.endDate).toISOString().slice(0, 10),
                guests: reservation.guests,
            });
        }
    }, [reservation]);

    const handleSave = async () => {
        setError(null);

        if (!editData.destination || !editData.startDate || !editData.endDate || editData.guests < 1) {
            setError("Por favor completa todos los campos correctamente.");
            return;
        }

        setLoading(true);
        try {
            const updated = await editReservation({ id: reservation.id, ...editData });
            onUpdated(updated);
            setOpen(false);
        } catch (err: any) {
            setError(err.message || "Error al actualizar la reservación");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">Editar</Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Editar Reservación</DialogTitle>
                </DialogHeader>

                <div className="space-y-4 mt-2">
                    {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

                    <div>
                        <label className="text-sm font-medium text-gray-700">Destino</label>
                        <Input
                            value={editData.destination}
                            onChange={(e) => setEditData({ ...editData, destination: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nombre</label>
                        <Input
                            value={editData.userName}
                            onChange={(e) => setEditData({ ...editData, userName: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Correo</label>
                        <Input
                            value={editData.userEmail}
                            onChange={(e) => setEditData({ ...editData, userEmail: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Fecha de inicio</label>
                        <Input
                            type="date"
                            value={editData.startDate}
                            onChange={(e) => setEditData({ ...editData, startDate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Fecha de fin</label>
                        <Input
                            type="date"
                            value={editData.endDate}
                            onChange={(e) => setEditData({ ...editData, endDate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Participantes</label>
                        <Input
                            type="number"
                            min={1}
                            value={editData.guests}
                            onChange={(e) => setEditData({ ...editData, guests: Number(e.target.value) })}
                        />
                    </div>
                </div>

                <DialogFooter className="flex justify-end gap-2 mt-2">
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave} disabled={loading}>
                        {loading ? "Guardando..." : "Guardar"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
