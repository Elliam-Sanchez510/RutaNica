"use client";

export function Footer() {
    return (
        <footer className="w-full border-t border-border bg-background py-6 mt-10">
            <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-muted-foreground text-sm">
                <span>&copy; {new Date().getFullYear()} RutaNica. Todos los derechos reservados.</span>
                <div className="flex gap-4">
                    <a href="/" className="hover:underline">Inicio</a>
                    <a href="/explorar" className="hover:underline">Explorar</a>
                    <a href="/rutas" className="hover:underline">Rutas</a>
                    <a href="/contacto" className="hover:underline">Contacto</a>
                </div>
            </div>
        </footer>
    );
}
