"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { registerUser } from "@/app/actions/registerUser";

export default function RegistroPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);

    try {
      const res = await registerUser(formData);
      if (res.success) {
        setMessage("✅ Usuario registrado correctamente");
      }
    } catch (err: any) {
      setMessage("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="granada-islets.jpg"
          alt="Nicaragua landscape"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:gap-12">
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md space-y-8 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl lg:p-12">
            <div className="space-y-2 text-center">
              <h1 className="font-sans text-3xl font-bold text-white">
                Crear Cuenta
              </h1>
              <p className="text-sm text-white/80">
                Únete y descubre Nicaragua
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-4">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Nombres y Apellidos"
                  className="w-full rounded-full border border-white/30 bg-white/20 px-6 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white/50 focus:bg-white/25 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Correo"
                  className="w-full rounded-full border border-white/30 bg-white/20 px-6 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white/50 focus:bg-white/25 focus:outline-none"
                  required
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Contraseña"
                  className="w-full rounded-full border border-white/30 bg-white/20 px-6 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white/50 focus:bg-white/25 focus:outline-none"
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full rounded-full border-2 border-white bg-transparent py-6 text-base font-semibold text-white transition-all hover:bg-white/20"
              >
                {loading ? "Registrando..." : "Crear Cuenta"}
              </Button>

              {message && (
                <p className="text-center text-sm text-white mt-3">{message}</p>
              )}
            </form>

            <div className="space-y-4 text-center">
              <Link
                href="/"
                className="block text-sm font-medium text-white/90 transition-colors hover:text-white"
              >
                Regresar
              </Link>
              <p className="text-sm text-white/80">
                ¿Ya tienes cuenta?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-white underline hover:text-white/90"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Galería lateral */}
        <div className="hidden items-center justify-center lg:flex">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src="/ciudad.jpg"
                  alt="Catedral de Granada"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl">
                <img
                  src="/san.webp"
                  alt="Vista aérea de ciudad colonial"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src="/san.jpeg"
                  alt="Playas de Nicaragua"
                  className="h-64 w-full object-cover"
                />
              </div>
              <div className="overflow-hidden rounded-3xl">
                <img
                  src="pla.jpg"
                  alt="Iglesia colonial"
                  className="h-64 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
