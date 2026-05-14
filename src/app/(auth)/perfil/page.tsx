"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
    LogOut, 
    Mail, 
    Calendar, 
    User, 
    Shield, 
    MapPin, 
    Camera,
    Settings as SettingsIcon,
    CreditCard
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [reservations, setReservations] = useState<any[]>([]);
    const [reservationsLoading, setReservationsLoading] = useState(true);
    const [reservationsError, setReservationsError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const [sessionResponse, reservationsResponse] = await Promise.all([
                    fetch("/api/session", { credentials: "include" }),
                    fetch("/api/reservations/mine", { credentials: "include" })
                ]);

                if (!sessionResponse.ok) {
                    router.push("/login");
                    return;
                }

                const sessionData = await sessionResponse.json();
                if (!sessionData.user) {
                    router.push("/login");
                    return;
                }

                const reservationsData = reservationsResponse.ok
                    ? await reservationsResponse.json()
                    : [];

                setUser(sessionData.user);
                setReservations(Array.isArray(reservationsData) ? reservationsData : []);

                if (!reservationsResponse.ok) {
                    setReservationsError("No se pudo cargar la información de reservaciones.");
                }
            } catch (error) {
                console.error("Error fetching perfil data:", error);
                setReservationsError("No se pudo cargar la información de reservaciones.");
            } finally {
                setLoading(false);
                setReservationsLoading(false);
            }
        }
        fetchData();
    }, [router]);

    const handleLogout = async () => {
        try {
            const response = await fetch("/api/logout", { method: "POST" });
            if (response.ok) {
                router.push("/login");
            }
        } catch (error) {
            console.error("Error logging out:", error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50/50 flex flex-col items-center pt-20 px-4">
                <Card className="w-full max-w-3xl overflow-hidden border-none shadow-xl bg-white">
                    <div className="h-32 w-full bg-slate-200 animate-pulse" />
                    <div className="px-8 pb-8">
                        <div className="relative -mt-12 flex justify-between items-end mb-8">
                            <Skeleton className="h-24 w-24 rounded-full border-4 border-white shadow-md" />
                            <div className="flex gap-2">
                                <Skeleton className="h-10 w-28" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-32" />
                            <Separator className="my-6" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <Skeleton className="h-12 w-full" />
                                    <Skeleton className="h-12 w-full" />
                                </div>
                                <div className="space-y-4">
                                    <Skeleton className="h-12 w-full" />
                                    <Skeleton className="h-12 w-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8 mt-10">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Profile Header Card */}
                <Card className="overflow-hidden border-none shadow-2xl bg-white/80 backdrop-blur-sm">
                    <div className="h-40 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/10" />
                        <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="bg-white/20 backdrop-blur-md text-white border-none hover:bg-white/30 transition-colors">
                                <Shield className="w-3 h-3 mr-1" /> Usuario Verificado
                            </Badge>
                        </div>
                    </div>
                    
                    <div className="px-6 sm:px-10 pb-8">
                        <div className="relative -mt-16 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6 mb-8">
                            <div className="relative group">
                                <Avatar className="h-32 w-32 border-4 border-white shadow-xl ring-2 ring-slate-100 transition-transform hover:scale-105 duration-300">
                                    <AvatarImage src={user.image} alt={user.name} />
                                    <AvatarFallback className="bg-slate-100 text-3xl font-bold text-slate-700">
                                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg border border-slate-100 text-slate-600 hover:text-blue-600 transition-all hover:scale-110 active:scale-95">
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>
                            
                            <div className="flex flex-wrap justify-center gap-3">
                                <Button variant="outline" className="rounded-full px-6 hover:bg-slate-50 transition-all">
                                    <SettingsIcon className="w-4 h-4 mr-2" /> Editar Perfil
                                </Button>
                                <Button onClick={handleLogout} variant="destructive" className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
                                    <LogOut className="w-4 h-4 mr-2" /> Cerrar Sesión
                                </Button>
                            </div>
                        </div>

                        <div className="text-center sm:text-left">
                            <h1 className="text-3xl font-extrabold text-slate-900 mb-1">{user.name || "Usuario"}</h1>
                            <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-slate-500 text-sm font-medium">
                                <span className="flex items-center gap-1">
                                    <Mail className="w-4 h-4" /> {user.email}
                                </span>
                                <span className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" /> Managua, Nicaragua
                                </span>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Main Content Tabs */}
                <Tabs defaultValue="info" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-8 bg-white/50 backdrop-blur-sm p-1 rounded-xl shadow-sm border border-slate-200">
                        <TabsTrigger value="info" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">
                            Información
                        </TabsTrigger>
                        <TabsTrigger value="reservas" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">
                            Mis Reservas
                        </TabsTrigger>
                        <TabsTrigger value="seguridad" className="rounded-lg py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-blue-600 transition-all">
                            Seguridad
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="info" className="space-y-6">
                        <Card className="border-none shadow-xl bg-white/90 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle className="text-xl">Datos Personales</CardTitle>
                                <CardDescription>Gestiona tu información personal y cómo otros te ven.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Nombre Completo</label>
                                        <p className="text-slate-800 font-medium">{user.name}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Correo Electrónico</label>
                                        <p className="text-slate-800 font-medium">{user.email}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Fecha de Registro</label>
                                        <div className="flex items-center gap-2 text-slate-800 font-medium">
                                            <Calendar className="w-4 h-4 text-blue-500" />
                                            {new Date(user.createdAt || Date.now()).toLocaleDateString("es-NI", { 
                                                year: 'numeric', 
                                                month: 'long', 
                                                day: 'numeric' 
                                            })}
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100/80 transition-colors">
                                        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 block">Teléfono</label>
                                        <p className="text-slate-800 font-medium">+505 8888-8888</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="reservas" className="space-y-6">
                        <Card className="border-none shadow-xl bg-white/90 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle className="text-xl">Actividad Reciente</CardTitle>
                                <CardDescription>Tus últimas rutas y reservaciones en un solo lugar.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                        {reservationsLoading ? (
                            <div className="space-y-4">
                                <Skeleton className="h-14 w-full rounded-3xl" />
                                <Skeleton className="h-14 w-full rounded-3xl" />
                                <Skeleton className="h-14 w-full rounded-3xl" />
                            </div>
                        ) : reservationsError ? (
                            <div className="text-center py-12">
                                <p className="text-red-500 font-semibold">{reservationsError}</p>
                            </div>
                        ) : reservations.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                                    <CreditCard className="w-8 h-8 text-slate-300" />
                                </div>
                                <h3 className="text-slate-900 font-semibold mb-1">Aún no tienes reservaciones</h3>
                                <p className="text-slate-500 text-sm max-w-[280px]">Parece que aún no has realizado ninguna reservación. ¡Explora destinos y reserva tu próxima aventura!</p>
                                <Link href="/explorar" className="mt-4 text-blue-600 font-semibold hover:text-blue-700">
                                    Ver destinos populares →
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {reservations.map((res) => (
                                    <Card key={res.id} className="border-none shadow-xl bg-white/90 backdrop-blur-sm">
                                        <CardContent className="space-y-4">
                                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                                <div>
                                                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400 font-bold">Destino</p>
                                                    <h3 className="text-2xl font-black text-slate-900">{res.destination?.name || "Destino"}</h3>
                                                    <p className="text-sm text-slate-500 mt-1">{res.destination?.location || "Ubicación desconocida"}</p>
                                                </div>
                                                <Badge className={"px-3 py-1 rounded-full font-black text-[10px] uppercase border-none " + (res.status === "Pendiente" ? "bg-amber-100 text-amber-700" : res.status === "Confirmado" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700")}>{res.status}</Badge>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-slate-600 text-sm">
                                                <div className="rounded-3xl bg-slate-50 p-4">
                                                    <p className="font-bold text-slate-900">Fecha de inicio</p>
                                                    <p>{new Date(res.startDate).toLocaleDateString("es-NI", { year: "numeric", month: "long", day: "numeric" })}</p>
                                                </div>
                                                <div className="rounded-3xl bg-slate-50 p-4">
                                                    <p className="font-bold text-slate-900">Invitados</p>
                                                    <p>{res.guests} personas</p>
                                                </div>
                                                <div className="rounded-3xl bg-slate-50 p-4">
                                                    <p className="font-bold text-slate-900">Solicitado el</p>
                                                    <p>{new Date(res.createdAt).toLocaleDateString("es-NI", { year: "numeric", month: "long", day: "numeric" })}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                                <div className="text-slate-500 text-sm">
                                                    <p><span className="font-bold text-slate-900">Nombre:</span> {res.userName}</p>
                                                    <p><span className="font-bold text-slate-900">Correo:</span> {res.userEmail}</p>
                                                </div>
                                                <Link href={`/destinos/${res.destinationId}`} className="text-blue-600 font-semibold hover:text-blue-700">
                                                    Ver detalles
                                                </Link>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="seguridad" className="space-y-6">
                        <Card className="border-none shadow-xl bg-white/90 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle className="text-xl">Privacidad y Seguridad</CardTitle>
                                <CardDescription>Controla el acceso a tu cuenta y tu privacidad.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                                            <Shield className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800">Contraseña</p>
                                            <p className="text-xs text-slate-500">Cambia tu contraseña periódicamente</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">Actualizar</Button>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                                            <User className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="font-semibold text-slate-800">Autenticación de dos pasos</p>
                                            <p className="text-xs text-slate-500">Añade una capa extra de seguridad</p>
                                        </div>
                                    </div>
                                    <Badge variant="outline" className="text-slate-400 border-slate-200 font-normal">Desactivado</Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
