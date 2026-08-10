import { getDestinationById } from "../../actions/destinos/getDestinationById";
import { getUserSession } from "@/lib/session";
import { notFound } from "next/navigation";
import {
  MapPin,
  Tag as TagIcon,
  ShieldCheck,
  ArrowLeft,
  LayoutDashboard,
  ImageIcon,
  Star
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BookingForm } from "./BookingForm";
import { ReviewForm } from "./ReviewForm";
import { ReviewList } from "./ReviewList";
import { AddToRouteButton } from "./AddToRouteButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default async function DestinationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const destinationId = parseInt(id);
  const destination = await getDestinationById(destinationId);
  const user = await getUserSession();

  if (!destination) {
    notFound();
  }

  const isOwner = user?.id === destination.ownerId;

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Top Navigation Bar */}
      <div className="sticky top-16 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-bold transition-all">
            <ArrowLeft className="h-5 w-5" />
            <span>Volver a Explorar</span>
          </Link>
          <div className="flex gap-4">
            <Badge className="bg-blue-50 text-blue-600 border-none font-bold px-4 py-1.5 rounded-full">
              {destination.category.name}
            </Badge>
          </div>
        </div>
      </div>

      {/* Hero Image Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="relative h-[220px] sm:h-[300px] md:h-[380px] w-full rounded-3xl sm:rounded-[2rem] overflow-hidden shadow-2xl group">
          {destination.image ? (
            <img
              src={destination.image}
              alt={destination.name}
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-slate-100 flex flex-col items-center justify-center text-slate-300">
              <ImageIcon className="h-20 w-20 mb-4" />
              <p className="font-bold uppercase tracking-widest text-sm">Sin Imagen Disponible</p>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-white/80 font-bold text-xs bg-white/10 backdrop-blur-md w-fit px-3 py-1 rounded-full">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {destination.location}
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter text-balance max-w-4xl">
                {destination.name}
              </h1>
              {destination.rating && destination.rating > 0 ? (
                <div className="flex items-center gap-2 text-white/90 text-sm">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{destination.rating.toFixed(1)}</span>
                  <span className="text-white/70">({destination.reviews.length} reseñas)</span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900">Sobre este lugar</h2>
              <p className="text-xl text-slate-500 leading-relaxed font-medium">
                {destination.description}
              </p>
            </div>

            <div className="h-px bg-slate-100 w-full"></div>

            {/* Owner Profile */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 p-6 sm:p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <Avatar className="h-20 w-20 border-4 border-white shadow-xl ring-1 ring-slate-100 flex-shrink-0">
                <AvatarImage src={destination.owner?.image ?? ""} />
                <AvatarFallback className="bg-blue-600 text-white font-bold text-2xl">
                  {destination.owner?.name ? destination.owner.name.charAt(0) : "?"}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <h3 className="text-xl font-black text-slate-900">{destination.owner?.name ?? "Anfitrión"}</h3>
                  <Badge className="bg-blue-100 text-blue-700 border-none px-3 py-0.5 rounded-md text-[10px] font-black uppercase">Socio Verificado</Badge>
                </div>
                <p className="text-slate-500 font-medium">Anfitrión del destino y encargado de tu experiencia.</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-3">
                  <span className="text-xs font-bold text-blue-600 bg-blue-100/50 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <ShieldCheck className="h-3 w-3" /> Identidad Confirmada
                  </span>
                </div>
              </div>
            </div>

            {/* Amenities / Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InfoCard
                icon={<TagIcon className="h-6 w-6 text-blue-600" />}
                title="Categoría"
                value={destination.category.name}
              />
              <InfoCard
                icon={<MapPin className="h-6 w-6 text-emerald-600" />}
                title="Ubicación Exacta"
                value={destination.location}
              />
            </div>

            <div className="h-px bg-slate-100 w-full"></div>

            {/* Reseñas Section */}
            <div>
              <ReviewList reviews={destination.reviews} />
              {user && !isOwner && (
                <ReviewForm destinationId={destination.id} user={user} />
              )}
            </div>
          </div>

          {/* Sticky Reservation Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-40">
              {isOwner ? (
                /* Owner Message */
                <Card className="border-none shadow-2xl bg-slate-900 text-white rounded-[2.5rem] overflow-hidden">
                  <CardContent className="p-10 text-center">
                    <div className="h-16 w-16 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 mx-auto mb-6">
                      <LayoutDashboard className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-black mb-4">¡Este lugar es tuyo!</h3>
                    <p className="text-slate-400 font-medium leading-relaxed mb-8">
                      Para gestionar las reservaciones y actualizar la información, dirígete a tu panel de socio.
                    </p>
                    <Button asChild className="w-full bg-white text-slate-900 hover:bg-slate-100 font-black h-14 rounded-2xl">
                      <Link href="/dashboard/mis-destinos">
                        Ir a mi Panel
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                /* Reservation Form */
                <Card className="border-none shadow-2xl bg-white rounded-[3rem] overflow-hidden border border-slate-100">
                  <CardContent className="p-10">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h3 className="text-2xl font-black text-slate-900">Reservar sitio</h3>
                        <p className="text-slate-500 text-sm font-medium">Completa los detalles</p>
                      </div>
                    </div>
                    <BookingForm destinationId={destination.id} />
                    
                    <div className="mt-6 flex flex-col gap-4">
                        <div className="flex items-center gap-4 w-full">
                            <div className="h-px bg-slate-100 flex-1"></div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">O también</span>
                            <div className="h-px bg-slate-100 flex-1"></div>
                        </div>
                        <AddToRouteButton destinationId={destination.id} />
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="mt-8 px-8 text-center">
                <p className="text-xs text-slate-400 font-medium">
                  ¿Tienes dudas? <span className="text-blue-600 font-bold cursor-pointer">Contacta al soporte de RutaNica</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon, title, value }: any) {
  return (
    <div className="p-6 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
      <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <p className="text-lg font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}
