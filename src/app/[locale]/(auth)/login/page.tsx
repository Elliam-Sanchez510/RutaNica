"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { loginUser } from "@/app/[locale]/(sites)/actions/user/loginUser";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Compass, Loader2 } from "lucide-react";


export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setError(null);
    setIsPending(true);
    try {
      const result = await loginUser(formData);
      
      if (result?.error) {
        setError(result.error);
        setIsPending(false);
      } else if (result?.success) {
        toast.custom(() => (
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4 rounded-2xl shadow-2xl border border-blue-500/30 flex items-center gap-3 w-80 animate-in slide-in-from-bottom-5 duration-300">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
              <Compass className="h-5 w-5 animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm">¡Inicio de sesión exitoso!</span>
              <span className="text-xs text-blue-100 font-medium">
                Has iniciado sesión correctamente.
              </span>
            </div>
          </div>
        ), { position: "bottom-right" });

        setTimeout(() => {
          router.push("/");
          router.refresh();
        }, 1500);
      }
    } catch (e) {
      console.error(e);
      setError("Algo salió mal. Inténtalo de nuevo.");
      setIsPending(false);
    }
  }

  return (
    <div className='relative flex min-h-screen items-center justify-center overflow-hidden'>
      {/* Fondo */}
      <div className='absolute inset-0 z-0'>
        <Image
          src='/atardecer.jpg'
          alt='Nicaragua landscape'
          fill
          className='object-cover'
          priority
        />
        <div className='absolute inset-0 bg-black/30' />
      </div>

      {/* Contenido */}
      <div className='relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2 lg:gap-12'>
        <div className='flex items-center justify-center'>
          <div className='w-full max-w-md space-y-8 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl lg:p-12'>
            <div className='space-y-2 text-center'>
              <h1 className='font-sans text-3xl font-bold text-white'>
                Iniciar Sesión
              </h1>
              <p className='text-sm text-white/80'>
                Explora los mejores lugares de Nicaragua
              </p>
            </div>

            <form action={handleSubmit} className='space-y-6'>
              <div className='space-y-4'>
                <input
                  type='email'
                  name='email'
                  placeholder='Correo'
                  className='w-full rounded-full border border-white/30 bg-white/20 px-6 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white/50 focus:bg-white/25 focus:outline-none'
                  required
                />
                <input
                  type='password'
                  name='password'
                  placeholder='Contraseña'
                  className='w-full rounded-full border border-white/30 bg-white/20 px-6 py-3 text-white placeholder-white/70 backdrop-blur-sm focus:border-white/50 focus:bg-white/25 focus:outline-none'
                  required
                />
              </div>

              {error && (
                <p className='text-center text-sm text-red-400'>{error}</p>
              )}

              <Button
                type='submit'
                className='w-full rounded-full border-2 border-white bg-transparent py-6 text-base font-semibold text-white transition-all hover:bg-white/20'
                disabled={isPending}
              >
                {isPending ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Iniciando...</span>
                  </div>
                ) : (
                  "Iniciar"
                )}
              </Button>
            </form>

            <div className='space-y-4 text-center'>
              <Link
                href='/'
                className='block text-sm font-medium text-white/90 transition-colors hover:text-white'
              >
                Regresar
              </Link>
              <p className='text-sm text-white/80'>
                ¿No tienes cuenta?{" "}
                <Link
                  href='/registro'
                  className='font-semibold text-white underline hover:text-white/90'
                >
                  Regístrate aquí
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Galería */}
        <div className='hidden items-center justify-center lg:flex'>
          <div className='grid grid-cols-2 gap-4'>
            <div className='space-y-4'>
              <div className='relative overflow-hidden rounded-3xl w-full h-64'>
                <Image
                  src='/catedral_Leon_Nicaragua.jpg'
                  alt='Catedral de Granada'
                  fill
                  className='object-cover'
                />
              </div>
              <div className='relative overflow-hidden rounded-3xl w-full h-64'>
                <Image
                  src='/playas.jpg'
                  alt='Vista aérea de ciudad colonial'
                  fill
                  className='object-cover'
                />
              </div>
            </div>
            <div className='space-y-4'>
              <div className='relative overflow-hidden rounded-3xl w-full h-64'>
                <Image
                  src='/iglesias-catolicas-nicaragua-12.webp'
                  alt='Playas de Nicaragua'
                  fill
                  className='object-cover'
                />
              </div>
              <div className='relative overflow-hidden rounded-3xl w-full h-64'>
                <Image
                  src='/castillo.webp'
                  alt='Iglesia colonial'
                  fill
                  className='object-cover'
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
