import ActivityCard from "./ActivityCard";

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
    activities: Activity[];
    featuredActivities?: Activity[];
}

export default function ActivityList({ activities }: Props) {
    return (
        <div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {activities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
            ))}
        </div>
    );
}
