import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity, selectCartTotal, selectCartCount } from '../redux/slices/cartSlice';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, CreditCard, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { items } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const totalPrice = useSelector(selectCartTotal);
  const cartCount = useSelector(selectCartCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity > 0) {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleCheckout = () => {
    if (token) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center gap-8 px-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="p-12 bg-orange-50 dark:bg-orange-900/10 rounded-[3rem] border-4 border-dashed border-orange-200 dark:border-orange-800"
        >
          <div className="bg-orange-600 p-6 rounded-full text-white shadow-2xl shadow-orange-600/30 mb-8 inline-block animate-pulse">
            <ShoppingBag size={48} />
          </div>
          <h2 className="text-4xl font-black mb-4">Your Cart is Empty</h2>
          <p className="text-xl text-slate-500 max-w-sm mb-12">Looks like you haven't added anything to your cart yet.</p>
          <Link 
            to="/" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-orange-600 hover:bg-orange-700 text-white font-black rounded-3xl shadow-xl shadow-orange-600/30 transition-all active:scale-95"
          >
            <span>Start Shopping</span>
            <ArrowRight size={24} />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 mb-24">
      <Link to="/" className="inline-flex items-center gap-2 text-orange-600 font-black hover:gap-3 transition-all mb-4 group">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span>Continue Shopping</span>
      </Link>
      
      <h1 className="text-4xl font-black tracking-tight flex items-center gap-4">
        Shopping Cart <span className="text-orange-600 opacity-30">({cartCount})</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-start">
        {/* Cart Items List */}
        <div className="space-y-6">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="bg-white dark:bg-slate-800 p-6 rounded-3xl border dark:border-slate-700 shadow-xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group"
              >
                <div className="w-40 h-40 bg-slate-50 dark:bg-slate-700 rounded-2xl overflow-hidden shadow-inner shrink-0 ring-4 ring-slate-100 dark:ring-slate-700">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="flex-grow text-center md:text-left">
                  <span className="text-[10px] uppercase font-black tracking-widest text-orange-500 mb-1 inline-block">{item.category}</span>
                  <h3 className="text-xl font-black mb-1">{item.title}</h3>
                  <p className="text-sm font-bold text-slate-400 line-clamp-2 md:line-clamp-1 max-w-md">{item.description}</p>
                  
                  <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
                    <span className="text-2xl font-black text-orange-600">${item.price}</span>
                    <span className="text-xs font-black px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg">-{Math.round(item.discountPercentage)}%</span>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-6 h-full justify-between min-w-[120px]">
                   <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 p-1.5 rounded-2xl shadow-inner border border-slate-200 dark:border-slate-600">
                      <button 
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-white dark:hover:bg-slate-600 rounded-xl transition-all text-orange-600 shadow-sm disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={18} />
                      </button>
                      <span className="w-10 text-center font-black text-lg">{item.quantity}</span>
                      <button 
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-white dark:hover:bg-slate-600 rounded-xl transition-all text-orange-600 shadow-sm"
                      >
                        <Plus size={18} />
                      </button>
                   </div>
                   
                   <button 
                    onClick={() => dispatch(removeFromCart(item))}
                    className="p-3 bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl transition-all active:scale-95"
                   >
                     <Trash2 size={24} />
                   </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <aside className="sticky top-24 space-y-8">
           <div className="bg-orange-600 dark:bg-orange-600 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-12 -translate-y-12 blur-2xl"></div>
             
             <h3 className="text-2xl font-black mb-8 border-b border-white/20 pb-4">Order Summary</h3>
             
             <div className="space-y-4 mb-10">
               <div className="flex justify-between font-bold opacity-80 uppercase tracking-widest text-xs">
                 <span>Items Count</span>
                 <span>{cartCount} units</span>
               </div>
               <div className="flex justify-between font-bold text-lg">
                 <span>Subtotal</span>
                 <span>${totalPrice.toFixed(2)}</span>
               </div>
               <div className="flex justify-between font-bold text-lg">
                 <span>Shipping</span>
                 <span className="text-green-300">FREE</span>
               </div>
               <div className="pt-4 border-t border-white/30 flex justify-between items-end">
                 <span className="text-xl font-black">Total Price</span>
                 <span className="text-4xl font-black font-mono tracking-tighter">${totalPrice.toFixed(2)}</span>
               </div>
             </div>

             <button 
              onClick={handleCheckout}
              className="w-full bg-white text-orange-600 py-6 rounded-3xl font-black text-xl hover:scale-[1.02] shadow-xl transition-all active:scale-[0.98] flex items-center justify-center gap-3"
             >
               <CreditCard size={28} />
               <span>Checkout</span>
             </button>
           </div>
           
           <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] border dark:border-slate-700 shadow-xl">
             <h4 className="font-black text-sm uppercase tracking-widest text-slate-400 mb-4 inline-block px-3 py-1 bg-slate-50 dark:bg-slate-700 rounded-full">Apply Promo Code</h4>
             <div className="flex gap-4">
               <input 
                type="text" 
                placeholder="PROMO20" 
                className="flex-grow bg-slate-100 dark:bg-slate-700/50 border-2 border-transparent focus:border-orange-600 rounded-2xl px-5 font-bold outline-none uppercase placeholder:opacity-30"
               />
               <button className="px-6 py-4 bg-slate-900 dark:bg-slate-700 text-white rounded-2xl font-black hover:bg-slate-800 transition-all">Apply</button>
             </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
