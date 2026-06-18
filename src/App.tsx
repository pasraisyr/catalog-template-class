import { CatalogPage } from './pages/CatalogPage';

/**
 * Clean Code Principle: Clean Root Structure.
 * The entry point of our application should be extremely simple.
 * It is clean to delegate all layout, styling, and state coordination
 * to specific pages, keeping the main App component highly focused.
 */
function App() {
  return <CatalogPage />;
}

export default App;
