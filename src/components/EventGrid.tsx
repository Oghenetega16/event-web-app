import EventCard from "./EventCard";

interface Event {
    id: string;
    name: string;
    description: string;
    date: string;
    location: string;
    capacity: number;
    petsAllowed: boolean;
    imageUrl?: string;
    category?: string;
}

interface EventsGridProps {
    events: Event[];
    onEventClick: (id: string) => void;
}

const EventsGrid: React.FC<EventsGridProps> = ({ events, onEventClick }) => {
    if (events.length === 0) {
        return (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No events found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {events.map(event => (
                <EventCard
                    key={event.id}
                    event={event}
                    onClick={() => onEventClick(event.id)}
                />
            ))}
        </div>
    );
};

export default EventsGrid;