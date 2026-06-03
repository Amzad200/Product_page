import { useState } from 'react';
import { useStore } from '../store/useStore';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

export const ProductList = () => {
    const products = useStore((state) => state.products);
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-1 rounded-md bg-blue-100">
                            <Sparkles className="h-4 w-4 text-blue-600" />
                        </div>
                        <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">New Arrival</span>
                    </div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Featured Collection</h2>
                    <p className="mt-4 max-w-2xl text-lg text-slate-500">
                        Discover our curated selection of high-quality products designed to elevate your lifestyle and daily experiences.
                    </p>
                </div>
                <div className="flex gap-2">
                    {['All', 'Electronics', 'Wearables', 'Accessories', 'Furniture'].map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat
                                ? 'bg-slate-900 text-white shadow-md'
                                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};
