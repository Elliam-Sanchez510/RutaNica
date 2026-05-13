import Link from "next/link";
import { Navbar } from "./navbar/nabvar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className='min-h-screen pt-16 bg-background'>
        {/* Hero Section */}
        <div className='mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center'>
          <h1 className='text-balance font-sans text-5xl font-bold  text-blue-900 tracking-tight  sm:text-6xl lg:text-7xl'>
            Descubre la Belleza de Nicaragua
          </h1>
          <p className='mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground'>
            Explora lugares increíbles, planifica rutas turísticas, encuentra
            actividades emocionantes y{" "}
            <span className='font-semibold text-foreground'>
              vive experiencias inolvidables
            </span>{" "}
            en el corazón de Centroamérica.
          </p>
          <div className='mt-10 flex items-center justify-center gap-4'>
            <Link
              href='/explorar'
              className='rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700'
            >
              Explorar Destinos
            </Link>
            <Link
              href='/promociones'
              className='rounded-lg border border-border bg-background px-6 py-3 font-medium text-foreground transition-colors hover:bg-accent'
            >
              Ver Promociones
            </Link>
          </div>
        </div>

        {/* Destinos Destacados */}
        <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8'>
          <h2 className='text-3xl font-bold text-foreground mb-8 text-center'>
            Destinos Destacados
          </h2>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            <div className='overflow-hidden rounded-xl shadow-lg'>
              <img
                src='/playas.jpg'
                alt='Playas de Nicaragua'
                className='h-64 w-full object-cover transition-transform hover:scale-105'
              />
              <div className='p-4'>
                <h3 className='text-xl font-semibold text-foreground'>
                  Playas Paradisíacas en un solo lugar
                </h3>
                <p className='text-sm text-muted-foreground mt-2'>
                  Relájate en las playas más hermosas del Pacífico y Caribe de
                  Nicaragua.
                </p>
              </div>
            </div>
            <div className='overflow-hidden rounded-xl shadow-lg'>
              <img
                src='https://www.welcometonicaragua.net/wp-content/uploads/2016/10/masaya-nicaragua-tours-volcano.jpg'
                alt='Aventura en Volcanes de Nicaragua'
                className='h-64 w-full object-cover transition-transform hover:scale-105'
              />
              <div className='p-4'>
                <h3 className='text-xl font-semibold text-foreground'>
                  Aventura en Volcanes
                </h3>
                <p className='text-sm text-muted-foreground mt-2'>
                  Camina por senderos volcánicos y disfruta de vistas
                  impresionantes.
                </p>
              </div>
            </div>
            <div className='overflow-hidden rounded-xl shadow-lg'>
              <img
                src='https://www.mapanicaragua.com/wp-content/uploads/2022/02/Iglesia-Catedral-Inmaculada-Granada-800x533.jpg'
                alt='Ciudades Coloniales de Nicaragua'
                className='h-64 w-full object-cover transition-transform hover:scale-105'
              />
              <div className='p-4'>
                <h3 className='text-xl font-semibold text-foreground'>
                  Ciudades Coloniales
                </h3>
                <p className='text-sm text-muted-foreground mt-2'>
                  Descubre la historia y arquitectura de ciudades llenas de
                  cultura.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rutas Recomendadas */}
        <section className='mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 bg-blue-50'>
          <h2 className='text-3xl font-bold text-foreground mb-8 text-center'>
            Rutas Recomendadas
          </h2>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            <div className='rounded-xl bg-white p-6 shadow hover:shadow-lg transition-shadow'>
              <h3 className='text-xl font-semibold text-foreground'>
                Ruta Colonial
              </h3>
              <p className='text-muted-foreground mt-2'>
                Explora las ciudades coloniales más emblemáticas en 3 días.
              </p>
            </div>
            <div className='rounded-xl bg-white p-6 shadow hover:shadow-lg transition-shadow'>
              <h3 className='text-xl font-semibold text-foreground'>
                Ruta de Volcanes
              </h3>
              <p className='text-muted-foreground mt-2'>
                Una aventura llena de volcanes activos y paisajes
                impresionantes.
              </p>
            </div>
            <div className='rounded-xl bg-white p-6 shadow hover:shadow-lg transition-shadow'>
              <h3 className='text-xl font-semibold text-foreground'>
                Ruta de Playas
              </h3>
              <p className='text-muted-foreground mt-2'>
                Relájate y disfruta de las playas más hermosas y tranquilas.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
