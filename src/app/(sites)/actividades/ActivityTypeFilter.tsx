import { Badge } from "@/components/ui/badge";

interface Props {
    activityTypes: { name: string; icon: any; color: string }[];
    selectedType: string;
    setSelectedType: (type: string) => void;
}

export default function ActivityTypeFilter({ activityTypes, selectedType, setSelectedType }: Props) {
    return (
        <div className='mb-12'>
            <h2 className='mb-6 font-sans text-2xl font-bold'>Tipo de Actividad</h2>
            <div className='grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6'>
                {activityTypes.map((type) => {
                    const Icon = type.icon;
                    const isSelected = selectedType === type.name;
                    return (
                        <button
                            key={type.name}
                            onClick={() => setSelectedType(type.name)}
                            className={`flex flex-col items-center gap-3 rounded-xl border-2 p-4 transition-all hover:scale-105 ${isSelected
                                    ? "border-orange-600 bg-orange-50 dark:bg-orange-950"
                                    : "border-border bg-card hover:border-orange-300"
                                }`}
                        >
                            <div className={`rounded-full p-3 ${type.color}`}>
                                <Icon className='h-6 w-6 text-white' />
                            </div>
                            <span className='text-center text-sm font-medium'>{type.name}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
