import { X, PawPrint, Calendar, Users, MapPin } from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import { fetchEventById } from "../api";
import formatDateLong from "../utils/formatDateLong";

interface EventDetailModalProps {
    eventId: string;
    onClose: () => void;
}

const EventDetailModal: React.FC<EventDetailModalProps> = ({ eventId, onClose }) => {
    const { data: event, isLoading, error } = useQuery({
        queryKey: ['event', eventId],
        queryFn: () => fetchEventById(eventId),
        enabled: !!eventId
    });

    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
                    <div className="animate-pulse space-y-4">
                        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !event) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg p-8 max-w-2xl w-full">
                    <p className="text-red-500">Error loading event details</p>
                    <button onClick={onClose} className="mt-4 px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-lg max-w-3xl w-full my-8 shadow-2xl">
                <div className="h-64 bg-gradient-to-br from-blue-400 to-purple-500 relative rounded-t-lg">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 transition-all"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="absolute bottom-6 left-6 right-6">
                        <h2 className="text-white text-3xl font-bold drop-shadow-lg">{event.name}</h2>
                    </div>
                </div>

                <div className="p-8">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold mb-2 text-gray-800">Description</h3>
                        <p className="text-gray-600 leading-relaxed">{event.description}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                            <Calendar className="w-5 h-5 text-blue-500 mt-1" />
                            <div>
                                <p className="text-sm font-semibold text-gray-700">Date</p>
                                <p className="text-gray-600">{formatDateLong(event.date)}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg">
                            <MapPin className="w-5 h-5 text-red-500 mt-1" />
                            <div>
                                <p className="text-sm font-semibold text-gray-700">Location</p>
                                <p className="text-gray-600">{event.location}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-purple-50 rounded-lg">
                            <Users className="w-5 h-5 text-purple-500 mt-1" />
                            <div>
                                <p className="text-sm font-semibold text-gray-700">Capacity</p>
                                <p className="text-gray-600">{event.capacity} people</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                            <PawPrint className="w-5 h-5 text-green-500 mt-1" />
                            <div>
                                <p className="text-sm font-semibold text-gray-700">Pets</p>
                                <p className="text-gray-600">{event.petsAllowed ? 'Allowed' : 'Not Allowed'}</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={onClose}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg"
                    >
                        Close Details
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventDetailModal;