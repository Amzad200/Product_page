import { Navbar } from './components/Navbar';
import { ProductList } from './components/ProductList';
import { ProductModal } from './components/ProductModal';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <ProductList />
      </main>
      <ProductModal />

      <footer className="bg-white border-t py-12">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <p className="text-sm text-slate-500">
            © 2026 LuxeShop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
