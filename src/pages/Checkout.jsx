import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartTotal, clearCart } from '../redux/slices/cartSlice';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, ChevronLeft, Send, Sparkles, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  
  const totalPrice = useSelector(selectCartTotal);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = () => {
    setStep(3);
    setTimeout(() => {
      dispatch(clearCart());
      // Logic for backend order would go here
    }, 2000);
  };

  if (items.length === 0 && step < 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center">
        <ShoppingBag size={64} className="text-slate-300" />
        <h2 className="text-3xl font-black">Nothing to Checkout</h2>
        <Link to="/" className="px-10 py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-xl shadow-indigo-600/30">
          Back to Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 md:py-24">
      <AnimatePresence mode="wait">
        {step === 3 ? (
          <motion.div 
            key="success"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-slate-800 p-16 rounded-[4rem] text-center shadow-2xl border-4 border-dashed border-green-200 dark:border-green-900 overflow-hidden"
          >
             <div className="bg-green-500 p-8 rounded-full text-white shadow-2xl shadow-green-500/40 mb-10 inline-block animate-bounce">
                <CheckCircle size={64} />
             </div>
             <h2 className="text-5xl font-black mb-6">Order Placed!</h2>
             <p className="text-2xl text-slate-500 font-bold mb-12">Thank you, {formData.name || 'valued customer'}. Your order has been successfully placed. We'll send an update to your email shortly.</p>
             <Link 
              to="/" 
              className="px-12 py-6 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl flex items-center justify-center gap-3 w-fit mx-auto"
             >
               <ChevronLeft size={28} />
               <span>Continue Shopping</span>
             </Link>
          </motion.div>
        ) : (
          <motion.div 
            key="checkout-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start"
          >
            {/* Left side: Order Info */}
            <div className="space-y-10">
              <div>
                <h1 className="text-4xl font-black mb-4">Complete Order</h1>
                <p className="text-slate-500 font-bold">Please provide your details below.</p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4 py-8 px-10 bg-indigo-600 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-12 -translate-y-12 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  <Sparkles size={48} className="shrink-0" />
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest opacity-60">Grand Total</span>
                    <h2 className="text-4xl font-black tracking-tight">${totalPrice.toFixed(2)}</h2>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-10 rounded-[3rem] border-2 border-dashed border-indigo-100 dark:border-slate-700">
                  <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                    <ShoppingBag size={24} className="text-indigo-600" />
                    Review Items
                  </h3>
                  <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {items.map(item => (
                      <div key={item.id} className="flex gap-4 items-center group">
                        <div className="w-16 h-16 bg-white dark:bg-slate-700 p-2 rounded-2xl border dark:border-slate-600 group-hover:scale-110 transition-transform">
                          <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain" />
                        </div>
                        <div className="flex-grow">
                          <h4 className="text-sm font-black text-slate-800 dark:text-white line-clamp-1">{item.title}</h4>
                          <span className="text-xs font-bold text-slate-400">Qty: {item.quantity} × ${item.price}</span>
                        </div>
                        <span className="text-sm font-black text-indigo-600">${item.quantity * item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Forms */}
            <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
               <div className="flex items-center gap-6 mb-12">
                  <div className={`p-4 rounded-3xl font-black text-xl transition-all ${step === 1 ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>1</div>
                  <div className="h-0.5 flex-grow bg-slate-100 dark:bg-slate-800"></div>
                  <div className={`p-4 rounded-3xl font-black text-xl transition-all ${step === 2 ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>2</div>
               </div>

               {step === 1 ? (
                 <form onSubmit={handleNext} className="space-y-6">
                    <h3 className="text-2xl font-black mb-8">Shipping Information</h3>
                    <div className="space-y-4">
                       <input 
                        type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} required
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                       />
                       <input 
                        type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} required
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                       />
                       <input 
                        type="text" name="address" placeholder="Shipping Address" value={formData.address} onChange={handleInputChange} required
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                       />
                       <div className="grid grid-cols-2 gap-4">
                         <input 
                          type="text" name="city" placeholder="City" value={formData.city} onChange={handleInputChange} required
                          className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                         />
                         <input 
                          type="text" name="zip" placeholder="ZIP Code" value={formData.zip} onChange={handleInputChange} required
                          className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                         />
                       </div>
                    </div>
                    <button type="submit" className="w-full mt-8 py-5 bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-2xl font-black text-lg transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3">
                      <span>Payment Info</span>
                      <ArrowRight size={20} />
                    </button>
                 </form>
               ) : (
                <div className="space-y-6">
                   <h3 className="text-2xl font-black mb-8 flex items-center justify-between">
                     Payment Details
                     <button onClick={() => setStep(1)} className="text-xs font-black text-indigo-600 underline uppercase tracking-widest">Edit Shipping</button>
                   </h3>
                   <div className="space-y-4">
                       <input 
                        type="text" name="cardNumber" placeholder="Card Number" value={formData.cardNumber} onChange={handleInputChange}
                        className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                       />
                       <div className="grid grid-cols-2 gap-4">
                         <input 
                          type="text" name="expiry" placeholder="MM / YY" value={formData.expiry} onChange={handleInputChange}
                          className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                         />
                         <input 
                          type="text" name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleInputChange}
                          className="w-full bg-slate-50 dark:bg-slate-800/50 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-6 py-4 font-bold outline-none"
                         />
                       </div>
                    </div>
                    <button 
                      onClick={handlePlaceOrder}
                      className="w-full mt-8 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg transition-all hover:scale-[1.02] shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3"
                    >
                      <Send size={20} />
                      <span>Place My Order</span>
                    </button>
                    <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest px-4">Secure multi-layer encrypted payment transaction via Lumina Shield®</p>
                </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
