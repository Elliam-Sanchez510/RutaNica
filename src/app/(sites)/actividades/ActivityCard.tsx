import Image from "next/image";
import { Clock, Users, MapPin, Star, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Activity {
    id: number;
    name: string;
    location: string;
    type: string;
    difficulty: string;
    duration: string;
    groupSize: string;
    price: number;
    rating: number;
    reviews: number;
    image: string;
    description: string;
    includes: string[];
}

interface Props {
    activity: Activity;
}

export default function ActivityCard({ activity }: Props) {
    const difficultyColor =
        activity.difficulty === "Fácil"
            ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
            : activity.difficulty === "Moderado"
                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                : activity.difficulty === "Difícil"
                    ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300"
                    : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300";

    return (
        <div className='group overflow-hidden rounded-xl border border-border bg-card shadow-md transition-all hover:shadow-xl'>
            <div className='relative h-56 overflow-hidden'>
                <Image
                    src={activity.image || "/placeholder.svg"}
                    alt={activity.name}
                    fill
                    className='object-cover transition-transform duration-300 group-hover:scale-110'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent' />
                <Badge className='absolute left-3 top-3 bg-orange-600 text-xs hover:bg-orange-700'>
                    {activity.type}
                </Badge>
                <div className='absolute bottom-3 left-3 right-3'>
                    <h3 className='font-sans text-lg font-bold text-white text-balance'>
                        {activity.name}
                    </h3>
                    <div className='flex items-center gap-1 text-xs text-white/90'>
                        <MapPin className='h-3 w-3' />
                        {activity.location}
                    </div>
                </div>
            </div>
            <div className='p-4'>
                <div className='mb-3 flex items-center justify-between text-xs'>
                    <div className='flex items-center gap-1'>
                        <Clock className='h-3 w-3 text-muted-foreground' />
                        <span>{activity.duration}</span>
                    </div>
                    <Badge variant='secondary' className={difficultyColor}>
                        {activity.difficulty}
                    </Badge>
                </div>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-1'>
                        <Star className='h-3.5 w-3.5 fill-yellow-400 text-yellow-400' />
                        <span className='text-sm font-semibold'>{activity.rating}</span>
                        <span className='text-xs text-muted-foreground'>({activity.reviews})</span>
                    </div>
                    <div className='text-right'>
                        <div className='text-lg font-bold text-orange-600'>${activity.price}</div>
                    </div>
                </div>
                <Button className='mt-4 w-full bg-orange-600 hover:bg-orange-700'>
                    <Calendar className='mr-2 h-4 w-4' />
                    Reservar
                </Button>
            </div>
        </div>
    );
}
