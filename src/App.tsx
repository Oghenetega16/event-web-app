import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EventWebApp from './EventWebApp';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        },
    },
});

const App: React.FC = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <EventWebApp />
        </QueryClientProvider>
    );
};

export default App;