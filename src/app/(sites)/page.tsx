import { getFeaturedDestinations } from "./actions/getFeaturedDestinations";
import { MapPin, ArrowRight, ImageIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default async function Home() {
  const destinations = await getFeaturedDestinations();

  return (
    <>
      <main className='min-h-screen bg-white'>
        {/* Hero Section - Más Premium */}
        <div className='relative overflow-hidden bg-white pt-24 pb-32'>
          <div className='absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 blur-3xl opacity-20'>
            <div className='aspect-square w-[800px] rounded-full bg-gradient-to-br from-blue-600 to-emerald-500' />
          </div>
          
          <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center'>
            <Badge variant="secondary" className="mb-6 bg-blue-50 text-blue-600 border-blue-100 px-4 py-1 rounded-full font-bold uppercase tracking-widest text-[10px]">
              Explora Nicaragua Tuanis
            </Badge>
            <h1 className='text-balance font-black text-6xl text-slate-900 tracking-tighter sm:text-7xl lg:text-8xl'>
              Descubre la Belleza <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
                de Nicaragua
              </span>
            </h1>
            <p className='mx-auto mt-8 max-w-2xl text-pretty text-xl leading-relaxed text-slate-500 font-medium'>
              Explora lugares increíbles, planifica rutas turísticas y vive experiencias inolvidables en el corazón de Centroamérica.
            </p>
            <div className='mt-12 flex flex-col sm:flex-row items-center justify-center gap-4'>
              <Link
                href='/explorar'
                className='w-full sm:w-auto rounded-2xl bg-slate-900 px-8 py-4 font-bold text-white transition-all hover:bg-slate-800 hover:scale-105 active:scale-95 shadow-xl shadow-slate-900/20'
              >
                Explorar Destinos
              </Link>
              <Link
                href='/promociones'
                className='w-full sm:w-auto rounded-2xl border-2 border-slate-100 bg-white px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-50 hover:border-slate-200 active:scale-95'
              >
                Ver Promociones
              </Link>
            </div>
          </div>
        </div>

        {/* Destinos Destacados - Dinámicos */}
        <section className='mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8'>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className='text-4xl font-black text-slate-900 tracking-tight'>
                Destinos Destacados
              </h2>
              <p className="text-slate-500 font-medium mt-2">Los lugares más recientes publicados por nuestra comunidad.</p>
            </div>
            <Link href="/explorar" className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all group">
              Ver todos los destinos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-sm sm:max-w-none mx-auto'>
            {destinations.map((dest) => (
              <Link key={dest.id} href={`/destinos/${dest.id}`} className="group">
                <div className='overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2'>
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden">
                    {dest.image ? (
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className='object-cover transition-transform duration-700 group-hover:scale-110'
                      />
                    ) : (
                      <div className="h-full w-full bg-slate-100 flex items-center justify-center text-slate-300">
                        <ImageIcon className="h-12 w-12" />
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-white/90 backdrop-blur-md text-slate-900 border-none font-bold px-4 py-1.5 rounded-full shadow-sm">
                        {dest.category.name}
                      </Badge>
                    </div>
                  </div>
                  <div className='p-6'>
                    <div className="flex items-center gap-1.5 text-blue-600 mb-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-xs font-black uppercase tracking-widest">{dest.location}</span>
                    </div>
                    <h3 className='text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1'>
                      {dest.name}
                    </h3>
                    <p className='text-sm text-slate-500 mt-2 font-medium line-clamp-2 leading-relaxed'>
                      {dest.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                      <span className="text-blue-600 font-black text-sm">Explorar</span>
                      <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {destinations.length === 0 && (
              <div className="col-span-full py-20 text-center bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
                <p className="text-slate-400 font-bold italic text-lg">No hay destinos publicados todavía.</p>
                <p className="text-slate-400 text-sm mt-2">¡Sé el primero en publicar uno!</p>
              </div>
            )}
          </div>
        </section>

        {/* Rutas Recomendadas */}
        <section className='bg-slate-50 py-32'>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className='text-4xl font-black text-slate-900 tracking-tight'>
                Rutas Recomendadas
              </h2>
              <p className="text-slate-500 font-medium mt-4 max-w-xl mx-auto">Itinerarios diseñados por expertos para que aproveches al máximo tu viaje.</p>
            </div>
            
            <div className='grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>
              <RouteCard 
                title="Ruta Colonial" 
                desc="Explora las ciudades coloniales más emblemáticas en 3 días." 
                icon="🏛️"
              />
              <RouteCard 
                title="Ruta de Volcanes" 
                desc="Una aventura llena de volcanes activos y paisajes impresionantes." 
                icon="🌋"
              />
              <RouteCard 
                title="Ruta de Playas" 
                desc="Relájate y disfruta de las playas más hermosas y tranquilas." 
                icon="🏖️"
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function RouteCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className='group rounded-3xl bg-white p-6 md:p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-slate-100'>
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className='text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors'>
        {title}
      </h3>
      <p className='text-sm text-slate-500 mt-2 font-medium leading-relaxed'>
        {desc}
      </p>
      <Button variant="ghost" className="mt-6 p-0 h-auto font-black text-blue-600 hover:bg-transparent hover:text-blue-700">
        Ver Itinerario <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  );
}

function Badge({ children, className }: { children: React.ReactNode; variant?: string; className?: string }) {
  return (
    <div className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", className)}>
      {children}
    </div>
  );
}

function Button({ children, className }: { children: React.ReactNode; variant?: string; className?: string }) {
  return (
    <button className={cn("inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50", className)}>
      {children}
    </button>
  );
}
