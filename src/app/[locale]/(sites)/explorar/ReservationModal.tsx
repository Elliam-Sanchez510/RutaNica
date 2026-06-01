"use client";

import { useState } from "react";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Calendar, Mail, User, CheckCircle2, Phone } from "lucide-react";
import { reserveDestination } from "@/app/actions/saveReservation";

interface ReservationModalProps {
    destinationName: string;
}

export function ReservationModal({ destinationName }: ReservationModalProps) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [guests, setGuests] = useState(1);
    const [startDate, setStartDate] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleReserve = async () => {
        setError(null);

        if (!fullName || !email || !phone) {
            setError("Por favor completa todos los campos personales.");
            return;
        }

        if (!startDate) {
            setError("Selecciona la fecha de la reserva.");
            return;
        }

        if (guests < 1) {
            setError("El número de participantes debe ser al menos 1.");
            return;
        }

        setLoading(true);
        try {
            await reserveDestination(
                destinationName,
                guests,
                startDate,
                startDate, // using the same date as endDate for a one-day reservation
                fullName,
                email,
                phone
            );
            setSuccess(true);
        } catch (err) {
            console.error(err);
            setError("Ocurrió un error al crear la reserva.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="default" className="w-full mt-2">
                    Reservar
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Reservar: {destinationName}</DialogTitle>
                </DialogHeader>

                {success ? (
                    <div className="p-4 text-center">
                        <CheckCircle2 className="mx-auto mb-2 h-10 w-10 text-green-600" />
                        <p className="mb-4 font-semibold text-green-600">¡Reserva creada con éxito!</p>
                        <DialogClose asChild>
                            <Button>Cerrar</Button>
                        </DialogClose>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {error && <p className="text-red-600 text-sm font-medium">{error}</p>}

                        <Card>
                            <CardHeader>
                                <CardTitle>Detalles Personales</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Nombre completo */}
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-primary" />
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Nombre completo</div>
                                        <Input
                                            type="text"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            placeholder="Nombre Apellido"
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-center gap-3">
                                    <Mail className="h-5 w-5 text-primary" />
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Correo electrónico</div>
                                        <Input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="correo@ejemplo.com"
                                        />
                                    </div>
                                </div>

                                {/* Teléfono */}
                                <div className="flex items-center gap-3">
                                    <Phone className="h-5 w-5 text-primary" />
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Teléfono</div>
                                        <Input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+505 8888 8888"
                                        />
                                    </div>
                                </div>

                                {/* Número de participantes */}
                                <div className="flex items-center gap-3">
                                    <Users className="h-5 w-5 text-primary" />
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Número de participantes</div>
                                        <Input
                                            type="number"
                                            min={1}
                                            value={guests}
                                            onChange={(e) => setGuests(Number(e.target.value))}
                                        />
                                    </div>
                                </div>

                                {/* Fecha */}
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-5 w-5 text-primary" />
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Fecha de la reserva</div>
                                        <Input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => setStartDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-end">
                            <Button onClick={handleReserve} disabled={loading}>
                                {loading ? "Reservando..." : "Confirmar Reserva"}
                            </Button>
                            <DialogClose asChild>
                                <Button variant="ghost">Cancelar</Button>
                            </DialogClose>
                        </DialogFooter>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
