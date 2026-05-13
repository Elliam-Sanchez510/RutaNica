import { Button } from "@/components/ui/button";
import { Filter, TrendingUp } from "lucide-react";

interface Props {
    difficulties: string[];
    selectedDifficulty: string | null;
    setSelectedDifficulty: (diff: string | null) => void;
    priceRange: string;
    setPriceRange: (range: string) => void;
    selectedType: string;
    setSelectedType: (type: string) => void;
}

export default function ActivityFilters({
    difficulties,
    selectedDifficulty,
    setSelectedDifficulty,
    priceRange,
    setPriceRange,
    selectedType,
    setSelectedType,
}: Props) {
    return (
        <div className='mb-8 flex flex-wrap items-center gap-4'>
            <div className='flex items-center gap-2'>
                <Filter className='h-5 w-5 text-muted-foreground' />
                <span className='font-semibold'>Filtros:</span>
            </div>

            {/* Difficulty Filter */}
            <div className='flex flex-wrap gap-2'>
                {difficulties.map((diff) => (
                    <Button
                        key={diff}
                        variant={selectedDifficulty === diff ? "default" : "outline"}
                        size='sm'
                        onClick={() =>
                            setSelectedDifficulty(selectedDifficulty === diff ? null : diff)
                        }
                        className={selectedDifficulty === diff ? "bg-orange-600 hover:bg-orange-700" : ""}
                    >
                        <TrendingUp className='mr-1 h-3 w-3' />
                        {diff}
                    </Button>
                ))}
            </div>

            {/* Price Filter */}
            <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className='rounded-lg border border-border bg-card px-4 py-2 text-sm'
            >
                <option value='all'>Todos los precios</option>
                <option value='low'>Menos de $40</option>
                <option value='medium'>$40 - $60</option>
                <option value='high'>Más de $60</option>
            </select>

            {/* Clear Filters */}
            {(selectedDifficulty || priceRange !== "all" || selectedType !== "Todas") && (
                <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => {
                        setSelectedDifficulty(null);
                        setPriceRange("all");
                        setSelectedType("Todas");
                    }}
                >
                    Limpiar filtros
                </Button>
            )}
        </div>
    );
}
