import Image from "next/image";
import { Search, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface Props {
    searchQuery: string;
    setSearchQuery: (q: string) => void;
}

export default function HeroSection({ searchQuery, setSearchQuery }: Props) {
    return (
        <div className='relative h-[500px] overflow-hidden'>
            <Image
                src='/adventure-activities-nicaragua-surfing-hiking-volc.jpg'
                alt='Actividades en Nicaragua'
                fill
                className='object-cover'
                priority
            />
            <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background' />
            <div className='relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center'>
                <Badge className='mb-4 bg-orange-500 text-white hover:bg-orange-600'>
                    <TrendingUp className='mr-1 h-3 w-3' />
                    Más de 50 actividades disponibles
                </Badge>
                <h1 className='mb-4 font-sans text-5xl font-bold text-white text-balance md:text-7xl'>
                    Vive la Aventura
                </h1>
                <p className='mb-8 max-w-2xl text-xl text-white/90 text-pretty'>
                    Desde surf en el Pacífico hasta senderismo en volcanes activos. Descubre experiencias únicas en Nicaragua
                </p>

                <div className='w-full max-w-4xl'>
                    <div className='relative'>
                        <Search className='absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground' />
                        <Input
                            type='text'
                            placeholder='Buscar actividades, deportes, aventuras...'
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className='h-16 rounded-full border-0 bg-white pl-12 pr-4 text-base shadow-2xl ring-0 focus-visible:ring-2 focus-visible:ring-orange-500'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
