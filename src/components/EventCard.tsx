import { PawPrint, Calendar, MapPin, Users } from "lucide-react";
import formatDate from "../utils/formDate";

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

interface EventCardProps {
    event: Event;
    onClick: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => (
    <div
        onClick={onClick}
        className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-blue-300 transform hover:-translate-y-1"
    >
        <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-white text-xl font-bold drop-shadow-lg line-clamp-2">{event.name}</h3>
            </div>

            {event.petsAllowed && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 shadow-lg">
                <PawPrint className="w-4 h-4" />
                Pet Friendly
                </div>
            )}
        </div>

        <div className="p-5">
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{event.description}</p>
            <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-700">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>{formatDate(event.date)}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span className="line-clamp-1">{event.location}</span>
                </div>

                <div className="flex items-center gap-2 text-gray-700">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span>Capacity: {event.capacity}</span>
                </div>
            </div>
        </div>
    </div>
);

export default EventCard;