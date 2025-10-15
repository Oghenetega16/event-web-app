import { Search, PawPrint } from "lucide-react";

interface SearchFilterProps {
    searchTerm: string;
    onSearchChange: (value: string) => void;
    petsFilter: boolean;
    onPetsFilterToggle: () => void;
    filteredCount: number;
    totalCount: number;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
    searchTerm,
    onSearchChange,
    petsFilter,
    onPetsFilterToggle,
    filteredCount,
    totalCount
}) => (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search events by name, description, or location..."
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
            </div>
            <button
                onClick={onPetsFilterToggle}
                className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                petsFilter
                    ? 'bg-green-500 text-white shadow-lg hover:bg-green-600'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
            >
                <PawPrint className="w-5 h-5" />
                Pet Friendly Only
            </button>
        </div>
        <div className="mt-4 text-sm text-gray-600">Showing {filteredCount} of {totalCount} events</div>
    </div>
);

export default SearchFilter;