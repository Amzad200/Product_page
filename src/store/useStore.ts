import { create } from 'zustand';
import type { StoreState, Product } from '../types';

const initialProducts: Product[] = [
    {
        id: 1,
        name: "AeroPulse Headphones",
        price: 299,
        description: "Experience high-fidelity sound with adaptive noise cancellation and 40-hour battery life. Designed for comfort and uncompromising audio quality.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
        category: "Electronics",
        rating: 4.8
    },
    {
        id: 2,
        name: "Lumina Smart Watch",
        price: 199,
        description: "Stay connected and track your wellness with the Lumina Smart Watch. Features an AMOLED display, heart rate monitoring, and GPS.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
        category: "Wearables",
        rating: 4.6
    },
    {
        id: 3,
        name: "Zenith Mechanial Keyboard",
        price: 159,
        description: "Type with precision on the Zenith Mechanical Keyboard. Custom switches, RGB lighting, and a solid aluminum frame for the ultimate experience.",
        image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600",
        category: "Accessories",
        rating: 4.9
    },
    {
        id: 4,
        name: "Nova Ergonomic Mouse",
        price: 89,
        description: "The Nova mouse is sculpted for comfort and engineered for performance. High-precision sensor and customizable buttons for peak productivity.",
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=600",
        category: "Accessories",
        rating: 4.7
    },
    {
        id: 5,
        name: "Solaris Power Bank",
        price: 59,
        description: "Never run out of juice with the Solaris Power Bank. 20,000mAh capacity with solar charging capabilities and fast-charge output.",
        image: "https://i.ibb.co.com/yF9kjyvm/568-BA113-C0-EB-4021-B4-D7-8-AC6-D1678-A3-C-1200x1200.png",
        category: "Electronics",
        rating: 4.5
    },
    {
        id: 6,
        name: "Vortex Gaming Chair",
        price: 349,
        description: "Elevate your gaming setup with the Vortex Gaming Chair. Ergonomic design, premium leatherette, and multiple adjustment options for long sessions.",
        image: "https://i.ibb.co.com/Qjj395z1/eureka-ergonomic-vortex-gc10-gaming-chair-grey-ac88028-3954.jpg",
        category: "Furniture",
        rating: 4.7
    },
    {
        id: 7,
        name: "Terra Desk Lamp",
        price: 79,
        description: "Brighten your workspace with the Terra Desk Lamp. Adjustable color temperature, flicker-free LED, and a built-in USB charging port.",
        image: "https://cdn3.evostore.io/productimages/vow_api/l/5f06e87e4927914b2e0001e7.jpg",
        category: "Accessories",
        rating: 4.4
    },
    {
        id: 8,
        name: "Bolt Charging Dock",
        price: 49,
        description: "Charge all your devices in one place. The Bolt Dock supports Qi wireless charging, dual USB-C ports, and a compact aluminum design.",
        image: "https://i.ibb.co.com/Z6Vgrc0f/pro-4.png",
        category: "Electronics",
        rating: 4.3
    },
    {
        id: 9,
        name: "Flex Stand for Laptops",
        price: 39,
        description: "Improve posture and airflow with the Flex Stand. Adjustable height and angle, lightweight aluminum build, compatible with laptops up to 17 inches.",
        image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=600",
        category: "Accessories",
        rating: 4.6
    },
    {
        id: 10,
        name: "Echo Smart Speaker",
        price: 129,
        description: "Fill any room with rich, room-filling sound. The Echo Smart Speaker includes voice assistant, multi-room sync, and a minimalist fabric finish.",
        image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=600",
        category: "Electronics",
        rating: 4.7
    },
    {
        id: 11,
        name: "Stratos Backpack",
        price: 99,
        description: "Carry your tech in style. The Stratos Backpack features a padded laptop compartment, water-resistant fabric, and hidden anti-theft pockets.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600",
        category: "Accessories",
        rating: 4.8
    },
    {
        id: 12,
        name: "Pulse Fitness Tracker",
        price: 109,
        description: "Track steps, sleep, and heart rate with the Pulse Fitness Tracker. Slim design, week-long battery life, and waterproof for swimming.",
        image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&q=80&w=600",
        category: "Wearables",
        rating: 4.5
    }
];

export const useStore = create<StoreState>((set) => ({
    products: initialProducts,
    selectedProduct: null,
    setSelectedProduct: (product) => set({ selectedProduct: product }),
    applyDiscount: (productId, percentage) => set((state) => ({
        products: state.products.map((p) =>
            p.id === productId
                ? { ...p, discountPrice: Math.round(p.price * (1 - percentage / 100)) }
                : p
        ),
        selectedProduct: state.selectedProduct?.id === productId
            ? { ...state.selectedProduct, discountPrice: Math.round(state.selectedProduct.price * (1 - percentage / 100)) }
            : state.selectedProduct
    })),
}));
