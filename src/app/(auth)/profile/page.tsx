"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Mail, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getUserSession, logoutUser } from "@/lib/session";

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUser() {
            const u = await getUserSession();
            if (!u) {
                router.push("/login");
                return;
            }
            setUser(u);
            setLoading(false);
        }
        fetchUser();
    }, [router]);

    const handleLogout = async () => {
        await logoutUser();
        router.push("/login");
    };

    if (loading)
        return (
            <p className="text-center mt-20 text-gray-400 text-lg font-medium animate-pulse">
                Cargando perfil...
            </p>
        );

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <Card className="max-w-md w-full shadow-lg border border-gray-200 rounded-2xl overflow-hidden bg-white">
                {/* Header suave */}
                <div className="bg-gray-100 h-28 flex items-center justify-center relative">
                    <div className="absolute bottom-0 transform translate-y-1/2 w-24 h-24 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-4xl font-semibold text-gray-700 shadow-sm">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                </div>

                <CardContent className="pt-14 text-center flex flex-col items-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-1">{user.name || "Usuario"}</h2>
                    <p className="text-gray-500 mb-6 text-sm">Perfil de usuario</p>

                    <div className="w-full space-y-3 mb-6">
                        <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 hover:bg-gray-100 transition-all">
                            <Mail className="h-5 w-5 text-gray-500" />
                            <span className="text-gray-700 text-sm">{user.email || "No disponible"}</span>
                        </div>
                        {user.createdAt && (
                            <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 hover:bg-gray-100 transition-all">
                                <Calendar className="h-5 w-5 text-gray-500" />
                                <span className="text-gray-700 text-sm">
                                    Registrado el {new Date(user.createdAt).toLocaleDateString("es-NI")}
                                </span>
                            </div>
                        )}
                    </div>

                    <Button
                        onClick={handleLogout}
                        variant="destructive"
                        className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium shadow-sm hover:shadow transition-all rounded-lg bg-red-100 text-red-700 hover:bg-red-200"
                    >
                        <LogOut className="h-5 w-5" /> Cerrar sesión
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
