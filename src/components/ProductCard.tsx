import { Star, ArrowRight } from 'lucide-react';
import type { Product } from '../types';
import { useStore } from '../store/useStore';

interface ProductCardProps {
    product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
    const setSelectedProduct = useStore((state) => state.setSelectedProduct);

    return (
        <div
            className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white transition-all hover:shadow-xl hover:shadow-blue-500/10"
            onClick={() => setSelectedProduct(product)}
        >
            <div className="aspect-[4/5] overflow-hidden bg-slate-200 sm:aspect-square">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
                {product.discountPrice && (
                    <div className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                        Sale
                    </div>
                )}
            </div>
            <div className="flex flex-1 flex-col space-y-2 p-5">
                <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{product.category}</p>
                    <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-medium text-slate-600">{product.rating}</span>
                    </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    <a href="#">
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.name}
                    </a>
                </h3>
                <div className="flex flex-1 flex-col justify-end">
                    <div className="mt-2 flex items-baseline gap-2">
                        {product.discountPrice ? (
                            <>
                                <span className="text-2xl font-bold text-slate-900">${product.discountPrice}</span>
                                <span className="text-sm font-medium text-slate-400 line-through">${product.price}</span>
                            </>
                        ) : (
                            <span className="text-2xl font-bold text-slate-900">${product.price}</span>
                        )}
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-blue-600">
                        View Details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                </div>
            </div>
        </div>
    );
};
