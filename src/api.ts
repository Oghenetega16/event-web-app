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

export const fetchEvents = async (): Promise<Event[]> => {
    const response = await fetch('https://my-json-server.typicode.com/Code-Pop/Touring-Vue-Router/events');
    if (!response.ok) throw new Error('Failed to fetch events');
    return response.json();
};

export const fetchEventById = async (id: string): Promise<Event> => {
    const response = await fetch(`https://my-json-server.typicode.com/Code-Pop/Touring-Vue-Router/events/${id}`);
    if (!response.ok) throw new Error('Failed to fetch event');
    return response.json();
};