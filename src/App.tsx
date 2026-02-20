import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { FormDesigner } from './components/FormDesigner';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FormDesigner />
    </QueryClientProvider>
  );
}

export default App;
