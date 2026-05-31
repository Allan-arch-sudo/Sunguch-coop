import { useState } from 'react';
import type { CartItem, MenuItem } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [tokens, setTokens] = useState(150); // Initial mock tokens for demonstration

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleMpesaCheckout = async (phoneNumber: string, total: number, discount: number) => {
    const finalAmount = total - discount;
    console.log(`Initiating REAL STK Push to ${phoneNumber} for KES ${finalAmount}`);
    
    try {
      const response = await fetch('http://localhost:3001/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber, amount: finalAmount })
      });

      const data = await response.json();

      if (response.ok) {
        alert(`STK Push sent to ${phoneNumber}. Please enter your M-Pesa PIN.`);
        // Note: Success state (tokens) should ideally be handled via callback in a production app
        const earnedTokens = Math.floor(finalAmount / 100);
        setTokens(prev => prev - (discount / 10) + earnedTokens);
        setCartItems([]);
        setIsCartOpen(false);
      } else {
        console.error('M-Pesa Error:', data.error);
        alert(`Payment failed: ${data.error?.errorMessage || 'Check your internet or credentials'}`);
      }
    } catch (error) {
      console.error('Network Error:', error);
      alert('Could not connect to the payment server. Make sure server.js is running.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
        tokens={tokens}
      />
      
      <main className="flex-grow">
        <Hero />
        <Menu onAddToCart={addToCart} />
        
        {/* About Section */}
        <section id="about" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="bg-brand-orange aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3">
                <img 
                  src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Gourmet Plated Meal" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-4xl font-black text-brand-charcoal mb-6 uppercase italic tracking-tighter">
                Discover the Unexplored White Meat
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                SUNGUCH Cooperation is bringing you the finest culinary secret of the country. We specialize in the most delicious, <span className="font-bold text-brand-orange">unexplored white meat</span> available today: premium rabbit.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Recognized as <span className="font-bold underline decoration-brand-orange">Kenya's Best</span>, our rabbit is leaner than chicken, higher in protein, and sustainably sourced. We've perfected a secret blend of herbs and spices that makes every bite of a "S<span className="text-brand-orange">u</span>nguch" meal a revelation.
              </p>
              <div className="flex gap-8">
                <div>
                  <div className="text-brand-orange font-black text-3xl">100%</div>
                  <div className="text-sm font-bold uppercase text-gray-500">Premium Rabbit</div>
                </div>
                <div>
                  <div className="text-brand-orange font-black text-3xl">KENYA'S</div>
                  <div className="text-sm font-bold uppercase text-gray-500">Finest Choice</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        userTokens={tokens}
        onMpesaCheckout={handleMpesaCheckout}
      />
    </div>
  );
}

export default App;
