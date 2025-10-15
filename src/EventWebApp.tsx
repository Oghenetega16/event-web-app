import { useState, useMemo, useEffect } from "react";
import useDebounce from "./hook/useDebounce";
import { fetchEvents } from "./api";
import { useQuery } from '@tanstack/react-query';
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorDisplay from "./components/ErrorDisplay";
import Header from "./components/Header";
import SearchFilter from "./components/SearchFilter";
import EventsGrid from "./components/EventGrid";
import Pagination from "./components/Pagination";
import EventDetailModal from "./components/EventDetailModal";


const EventWebApp: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [petsFilter, setPetsFilter] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
    const itemsPerPage = 6;

    const debouncedSearch = useDebounce(searchTerm, 300);

    const { data: events = [], isLoading, error } = useQuery({
        queryKey: ['events'],
        queryFn: fetchEvents
    });

    const filteredEvents = useMemo(() => {
        let filtered = events;

        if (petsFilter) {
            filtered = filtered.filter(event => event?.petsAllowed);
        }

        if (debouncedSearch) {
            const searchLower = debouncedSearch.toLowerCase();
            filtered = filtered.filter(
                event =>
                event?.name?.toLowerCase().includes(searchLower) ||
                event?.description?.toLowerCase().includes(searchLower) ||
                event?.location?.toLowerCase().includes(searchLower)
            );
        }

        return filtered;
    }, [events, petsFilter, debouncedSearch]);

    const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedEvents = filteredEvents.slice(startIndex, startIndex + itemsPerPage);

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch, petsFilter]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <ErrorDisplay />;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 font-kumbh-sans">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <Header />
                
                <SearchFilter
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    petsFilter={petsFilter}
                    onPetsFilterToggle={() => setPetsFilter(!petsFilter)}
                    filteredCount={filteredEvents.length}
                    totalCount={events.length}
                />

                <EventsGrid
                    events={paginatedEvents}
                    onEventClick={setSelectedEventId}
                />

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>

            {selectedEventId && (
                <EventDetailModal
                    eventId={selectedEventId}
                    onClose={() => setSelectedEventId(null)}
                />
            )}
        </div>
    );
};

export default EventWebApp;

