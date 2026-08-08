"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/app/[locale]/admin/actions/usuarios/loginAdmin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, AlertCircle, Loader2 } from "lucide-react";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function AdminLoginPage() {
    const [state, formAction, isPending] = useActionState(loginAdmin, null);
    const router = useRouter();

    useEffect(() => {
        if (state?.success) {
            toast.custom(() => (
              <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-blue-500/30 flex items-center gap-3 w-80 animate-in slide-in-from-bottom-5 duration-300">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-blue-400">Acceso Autorizado</span>
                  <span className="text-xs text-slate-400 font-medium">
                    Has iniciado sesión correctamente como Administrador.
                  </span>
                </div>
              </div>
            ), { position: "bottom-right" });

            const timer = setTimeout(() => {
                router.push("/admin");
                router.refresh();
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [state, router]);

    return (
        <div className="flex h-dvh items-center justify-center overflow-hidden bg-slate-950 p-4 selection:bg-blue-600 selection:text-white">
            <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
                <div className="flex justify-center mb-8">
                    <div className="h-16 w-16 bg-gradient-to-br from-blue-600 to-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-blue-600/40 rotate-3 transition-transform hover:rotate-0">
                        <ShieldCheck className="h-10 w-10" />
                    </div>
                </div>

                <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-xl text-white shadow-2xl rounded-3xl overflow-hidden relative">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-emerald-500 to-blue-600"></div>
                    <CardHeader className="space-y-1 text-center pt-8 pb-6">
                        <CardTitle className="text-3xl font-black tracking-tight text-white">Acceso Admin</CardTitle>
                        <CardDescription className="text-slate-400 font-medium">
                            Panel de Control RutaNica
                        </CardDescription>
                    </CardHeader>
                    <form action={formAction}>
                        <CardContent className="grid gap-6 px-8">
                            {state?.error && (
                                <div className="bg-rose-500/10 border border-rose-500/50 text-rose-400 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold animate-in shake duration-300">
                                    <AlertCircle className="h-5 w-5" />
                                    {state.error}
                                </div>
                            )}

                            <div className="grid gap-2">
                                <Label htmlFor="email" className="text-slate-400 font-bold text-xs uppercase tracking-widest ml-1">Email Corporativo</Label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="admin@rutanica.com"
                                    required
                                    className="bg-slate-800/50 border-slate-700/50 focus:border-blue-500/50 focus:ring-0 text-white h-12 rounded-xl transition-all"
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password" className="text-slate-400 font-bold text-xs uppercase tracking-widest ml-1">Contraseña</Label>
                                <Input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="bg-slate-800/50 border-slate-700/50 focus:border-blue-500/50 focus:ring-0 text-white h-12 rounded-xl transition-all"
                                />
                            </div>
                        </CardContent>
                        <CardFooter className="p-8 pt-4">
                            <Button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-black h-12 rounded-xl shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                                disabled={isPending}
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Verificando...
                                    </>
                                ) : (
                                    "Iniciar Sesión Segura"
                                )}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>

                <p className="mt-8 text-center text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
                    RutaNica v2.0 • Restricted Access Area
                </p>
            </div>
        </div>
    );
}
