export interface Product {
    id: number;
    name: string;
    price: number;
    discountPrice?: number;
    description: string;
    image: string;
    category: string;
    rating: number;
}

export interface StoreState {
    products: Product[];
    selectedProduct: Product | null;
    setSelectedProduct: (product: Product | null) => void;
    applyDiscount: (productId: number, percentage: number) => void;
}

export const TYPES_LOADED = true;
