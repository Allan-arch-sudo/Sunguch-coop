import { ShoppingCart, Menu as MenuIcon, Coins } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  tokens?: number;
}

export default function Header({ cartCount, onCartClick, tokens = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-brand-charcoal text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="bg-brand-orange p-2 rounded-full text-2xl shadow-lg shadow-brand-orange/20 flex items-center justify-center">
            🐰
          </div>
          <h1 className="text-xl font-black tracking-tighter flex items-baseline uppercase italic">
            S<span className="text-brand-orange">u</span>nguch
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
            <Coins size={16} className="text-brand-orange" />
            <span className="text-sm font-bold">{tokens} Tokens</span>
          </div>
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-brand-charcoal">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden p-2">
            <MenuIcon size={24} />
          </button>
          <nav className="hidden md:flex gap-6 font-medium">
            <a href="#menu" className="hover:text-brand-orange transition-colors">Menu</a>
            <a href="#about" className="hover:text-brand-orange transition-colors">About</a>
            <a href="#locations" className="hover:text-brand-orange transition-colors">Locations</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
