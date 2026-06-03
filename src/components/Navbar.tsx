import { ShoppingBag, Search, Menu } from 'lucide-react';

export const Navbar = () => {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4">
                    <Menu className="h-6 w-6 text-slate-600 lg:hidden" />
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                            <ShoppingBag className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-900">LuxeShop</span>
                    </div>
                </div>

                <div className="hidden lg:flex lg:gap-x-12">
                    {['Featured', 'Shop', 'Categories', 'Deals'].map((item) => (
                        <a key={item} href="#" className="text-sm font-semibold leading-6 text-slate-700 hover:text-blue-600 transition-colors">
                            {item}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <button className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500">
                        <Search className="h-5 w-5" />
                    </button>
                    <button className="relative rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500">
                        <ShoppingBag className="h-5 w-5" />
                        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-medium text-white">
                            0
                        </span>
                    </button>
                </div>
            </div>
        </nav>
    );
};
