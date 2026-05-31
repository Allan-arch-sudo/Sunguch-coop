import type { MenuItem } from '../types';
import { Plus } from 'lucide-react';

const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: 'Sunguch Original Bucket',
    description: '8 pieces of our secret-recipe crispy fried rabbit. Perfect for the family.',
    price: 1850,
    category: 'Bucket',
    image: '🍗'
  },
  {
    id: 2,
    name: 'Pili Pili Blaze Box',
    description: '2 spicy rabbit pieces, large fries, coleslaw, and a soda.',
    price: 450,
    category: 'Box Meal',
    image: '🌶️'
  },
  {
    id: 3,
    name: 'Nakuru BBQ Wings',
    description: '6 rabbit wings glazed in our smoky Nakuru BBQ sauce.',
    price: 600,
    category: 'Box Meal',
    image: '🔥'
  },
  {
    id: 4,
    name: 'The Nyandarua Platter',
    description: 'A feast! 4 pieces, extra fries, 2 sides, and a large drink.',
    price: 950,
    category: 'Box Meal',
    image: '🍱'
  },
  {
    id: 5,
    name: 'Masala Fries',
    description: 'Crispy golden fries tossed in our signature masala blend.',
    price: 200,
    category: 'Side',
    image: '🍟'
  },
  {
    id: 6,
    name: 'Fresh Garden Salad',
    description: 'Locally sourced greens with a zesty lemon dressing.',
    price: 150,
    category: 'Side',
    image: '🥗'
  }
];

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-brand-charcoal mb-4 uppercase italic tracking-tighter">
            Our Addictive Menu
          </h2>
          <div className="w-24 h-2 bg-brand-orange mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item) => (
            <div 
              key={item.id} 
              className="group bg-white border-2 border-brand-charcoal/5 rounded-2xl overflow-hidden hover:border-brand-orange transition-all hover:shadow-xl flex flex-col"
            >
              <div className="h-48 bg-gray-100 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform">
                {item.image}
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-brand-charcoal uppercase leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-brand-orange font-black text-lg">
                    KES {item.price}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-6 flex-grow">
                  {item.description}
                </p>
                <button 
                  onClick={() => onAddToCart(item)}
                  className="w-full bg-brand-charcoal text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-brand-orange transition-colors"
                >
                  <Plus size={20} />
                  ADD TO BUCKET
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
