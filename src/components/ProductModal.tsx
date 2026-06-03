import { useEffect, useMemo } from 'react';
import { X, Tag, Star, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { useStore } from '../store/useStore';

export const ProductModal = () => {
    const { selectedProduct, setSelectedProduct, applyDiscount } = useStore();

    useEffect(() => {
        if (selectedProduct) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProduct]);

    const savings = useMemo(() => {
        if (!selectedProduct || !selectedProduct.discountPrice) return 0;
        return selectedProduct.price - selectedProduct.discountPrice;
    }, [selectedProduct]);

    if (!selectedProduct) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={() => setSelectedProduct(null)}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl transition-all animate-in fade-in zoom-in duration-300">
                <button
                    onClick={() => setSelectedProduct(null)}
                    className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-slate-500 hover:bg-white hover:text-slate-900 transition-colors shadow-sm border"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Image Section */}
                    <div className="relative aspect-square lg:aspect-auto h-full min-h-[400px] bg-slate-100">
                        <img
                            src={selectedProduct.image}
                            alt={selectedProduct.name}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col p-8 lg:p-12">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-600">
                                    {selectedProduct.category}
                                </span>
                                <div className="flex items-center gap-1 border-l pl-2 ml-2">
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                    <span className="text-sm font-medium text-slate-700">{selectedProduct.rating} / 5.0</span>
                                </div>
                            </div>
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">{selectedProduct.name}</h2>

                            <div className="flex items-baseline gap-3 mb-6">
                                {selectedProduct.discountPrice ? (
                                    <>
                                        <span className="text-4xl font-bold text-blue-600">${selectedProduct.discountPrice}</span>
                                        <span className="text-xl font-medium text-slate-400 line-through">${selectedProduct.price}</span>
                                    </>
                                ) : (
                                    <span className="text-4xl font-bold text-slate-900">${selectedProduct.price}</span>
                                )}
                            </div>

                            <p className="text-slate-600 leading-relaxed mb-8">
                                {selectedProduct.description}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                    <Truck className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-medium text-slate-700">Free Delivery</span>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-medium text-slate-700">2-Year Warranty</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <button
                                    className="w-full rounded-2xl bg-slate-900 py-4 text-center font-bold text-white hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10"
                                >
                                    Add to Cart
                                </button>

                                {!selectedProduct.discountPrice && (
                                    <button
                                        onClick={() => applyDiscount(selectedProduct.id, 20)}
                                        className="w-full group flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-600 border-dashed bg-blue-50 py-4 text-center font-bold text-blue-600 hover:bg-blue-100 transition-colors"
                                    >
                                        <Tag className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                        Apply 20% Discount
                                    </button>
                                )}

                                {selectedProduct.discountPrice && (
                                    <div className="rounded-2xl bg-green-50 border border-green-100 p-4 text-center">
                                        <p className="text-sm font-semibold text-green-700">
                                            Great choice! You saved <span className="font-bold underline">${savings}</span> with this discount.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-auto pt-8 flex items-center justify-center gap-6">
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                <RefreshCcw className="h-4 w-4" />
                                30-day returns
                            </div>
                            <div className="h-1 w-1 rounded-full bg-slate-300" />
                            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                                <ShieldCheck className="h-4 w-4" />
                                Secure check
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
