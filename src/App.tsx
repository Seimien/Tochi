import { BasketProvider } from './contexts/BasketContext';
import { sampleBasket } from './data/menu';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { Home } from './pages/Home';
import { useScreenInit } from './useScreenInit';

export function App() {
  useDocumentMeta();
  const screen = useScreenInit();
  const seededEntries =
  screen?.seedBasket === 'filled' ? sampleBasket : screen?.seedBasket === 'empty' ? [] : undefined;

  return (
    <BasketProvider initialEntries={seededEntries}>
      <Home />
    </BasketProvider>);

}
