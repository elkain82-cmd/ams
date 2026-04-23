import { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from 'react-query';
import { BrowserRouter } from 'react-router-dom';
import { AlertProvider } from '@components/common/AlertProvider';
import { Toaster } from '@components/ui/sonner';
import { SessionProvider } from './SessionProvider';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 60, // 60 minutes
    },
  },
});

interface AppProvidersProps {
  children: ReactNode;
}

export default function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <SessionProvider>
          <AlertProvider>
            {children}
            <Toaster position="top-center" expand={false} richColors closeButton />
          </AlertProvider>
        </SessionProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

