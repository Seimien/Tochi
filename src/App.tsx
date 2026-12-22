import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BasketProvider } from './contexts/BasketContext';
import { sampleBasket } from './data/menu';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { useMenuCatalog } from './hooks/useMenuCatalog';
import { Home } from './pages/Home';
import { Admin } from './pages/Admin';
import { useScreenInit } from './useScreenInit';

export function App() {
  const isAdminHost = window.location.hostname === 'admin.tochiexculsive.online' ||
  window.location.hostname.startsWith('admin.');
  if (isAdminHost || window.location.pathname.startsWith('/admin')) return <Admin />;
  return <QueryClientProvider client={queryClient}><ConsumerApp /></QueryClientProvider>;
}

const queryClient = new QueryClient();

function ConsumerApp() {
  useDocumentMeta();
  const screen = useScreenInit();
  const { categories, items } = useMenuCatalog();
  const seededEntries =
  screen?.seedBasket === 'filled' ? sampleBasket : screen?.seedBasket === 'empty' ? [] : undefined;

  return (
    <BasketProvider items={items} initialEntries={seededEntries}>
      <Home categories={categories} items={items} />
    </BasketProvider>);

}
