import { Instagram, Facebook, X } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-orange p-1.5 rounded-full">
                <span className="text-xl font-black">S</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight">SUNGUCH</h1>
            </div>
            <p className="text-white/60 max-w-xs">
              Kenya's premium rabbit fast-food chain. Born in Nyandarua, loved in Nakuru.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold uppercase mb-6 tracking-widest text-brand-orange">Quick Links</h4>
            <ul className="space-y-4 text-white/80">
              <li><a href="#menu" className="hover:text-brand-orange transition-colors">Full Menu</a></li>
              <li><a href="#locations" className="hover:text-brand-orange transition-colors">Our Locations</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Join the Team</a></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Bulk Orders</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold uppercase mb-6 tracking-widest text-brand-orange">Follow the Hop</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <X size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 text-center text-white/40 text-sm font-medium">
          <p>© {new Date().getFullYear()} SUNGUCH COOPERATION. ALL RIGHTS RESERVED.</p>
          <p className="mt-2 uppercase tracking-[0.2em]">The Crunch That Hops</p>
        </div>
      </div>
    </footer>
  );
}
