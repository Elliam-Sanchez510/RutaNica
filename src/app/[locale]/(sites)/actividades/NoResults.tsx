import { Compass } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
    resetFilters: () => void;
}

export default function NoResults({ resetFilters }: Props) {
    return (
        <div className='py-20 text-center'>
            <Compass className='mx-auto mb-4 h-16 w-16 text-muted-foreground' />
            <h3 className='mb-2 font-sans text-xl font-semibold'>No se encontraron actividades</h3>
            <p className='mb-4 text-muted-foreground'>
                Intenta ajustar los filtros o buscar algo diferente
            </p>
            <Button onClick={resetFilters}>Ver todas las actividades</Button>
        </div>
    );
}
