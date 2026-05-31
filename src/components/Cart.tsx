import { useState } from 'react';
import type { CartItem } from '../types';
import { X, Minus, Plus, MessageSquare, Phone, Coins, Smartphone } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  userTokens: number;
  onMpesaCheckout: (phone: string, total: number, discount: number) => void;
}

export default function Cart({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  userTokens,
  onMpesaCheckout
}: CartProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [useTokens, setUseTokens] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tokenDiscount = useTokens ? Math.min(total, userTokens * 10) : 0;
  const grandTotal = total - tokenDiscount;

  const handleMpesaClick = () => {
    if (!phoneNumber || !phoneNumber.match(/^(254|\+254|0)?(7|1)\d{8}$/)) {
      alert('Please enter a valid M-Pesa phone number (e.g. 0712345678)');
      return;
    }
    
    setIsProcessing(true);
    // Simulate immediate feedback
    setTimeout(() => {
      onMpesaCheckout(phoneNumber, total, tokenDiscount);
      setIsProcessing(false);
    }, 500);
  };
  
  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;
    
    let message = "🐰 *SUNGUCH ORDER* 🐰\n\n";
    items.forEach(item => {
      message += `• ${item.quantity}x ${item.name} (KES ${item.price * item.quantity})\n`;
    });
    if (tokenDiscount > 0) {
      message += `\n*Discount (Tokens): -KES ${tokenDiscount}*\n`;
    }
    message += `\n*TOTAL: KES ${grandTotal}*\n\n`;
    message += `📍 My Location: \n`;
    message += `📞 Contact: ${phoneNumber || 'Enter phone number'}`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/254700000000?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-brand-charcoal/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in">
        <div className="p-6 bg-brand-charcoal text-white flex justify-between items-center">
          <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-2">
            Your Bucket <span className="text-brand-orange text-sm bg-white/10 px-2 py-1 rounded-full">{items.length}</span>
          </h2>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <span className="text-6xl mb-4 opacity-20">🐰</span>
              <p className="text-gray-400 font-medium">Your bucket is empty. <br /> Time to fill it up!</p>
            </div>
          ) : (
            <>
              <div className="space-y-6 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b border-gray-100 pb-6">
                    <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center text-3xl">
                      {item.image}
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-bold text-brand-charcoal uppercase text-sm">{item.name}</h4>
                        <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-red-500">
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-brand-orange font-black text-sm mb-3">KES {item.price * item.quantity}</p>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Token Redemption */}
              <div className="bg-brand-orange/5 p-4 rounded-2xl border border-brand-orange/20 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Coins size={18} className="text-brand-orange" />
                    <span className="font-bold text-sm">Token Rewards</span>
                  </div>
                  <span className="text-xs font-bold text-brand-orange">{userTokens} available</span>
                </div>
                <p className="text-[11px] text-gray-500 mb-4">1 Token = KES 10 Discount</p>
                <button 
                  onClick={() => setUseTokens(!useTokens)}
                  disabled={userTokens === 0}
                  className={`w-full py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                    useTokens 
                    ? 'bg-brand-orange text-white' 
                    : 'bg-white border-2 border-brand-orange text-brand-orange hover:bg-brand-orange/10'
                  } ${userTokens === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {useTokens ? 'Redeeming Tokens' : 'Redeem Tokens'}
                </button>
              </div>

              {/* Phone Number Input */}
              <div className="space-y-2 mb-6">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-1">M-Pesa Number</label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="tel" 
                    placeholder="07XX XXX XXX"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:border-brand-orange focus:outline-none font-bold transition-colors"
                  />
                </div>
              </div>
            </>
          )}
        </div>
        
        {items.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-200 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 font-bold uppercase">Subtotal</span>
                <span className="font-bold">KES {total}</span>
              </div>
              {useTokens && (
                <div className="flex justify-between items-center text-sm text-green-600">
                  <span className="font-bold uppercase">Token Discount</span>
                  <span className="font-bold">- KES {tokenDiscount}</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-2">
                <span className="text-gray-600 font-black uppercase text-sm">Grand Total</span>
                <span className="text-2xl font-black text-brand-charcoal">KES {grandTotal}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3">
              <button 
                onClick={handleMpesaClick}
                disabled={isProcessing}
                className={`w-full bg-[#AF1E2D] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#AF1E2D]/20 ${isProcessing ? 'opacity-70 cursor-wait' : ''}`}
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2 animate-pulse">
                    <Smartphone size={24} />
                    SENDING STK PUSH...
                  </span>
                ) : (
                  <>
                    <Smartphone size={24} />
                    PAY VIA M-PESA (STK PUSH)
                  </>
                )}
              </button>
              
              <button 
                onClick={handleWhatsAppOrder}
                className="w-full bg-[#25D366] text-white font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-[#25D366]/20 opacity-80"
              >
                <MessageSquare size={24} />
                ORDER VIA WHATSAPP
              </button>
            </div>
            
            <p className="text-[10px] text-center text-gray-400 mt-2 uppercase font-bold tracking-widest">
              Secure Payments powered by Daraja API
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
