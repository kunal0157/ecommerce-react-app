import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { PlusCircle, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="group bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden border border-slate-100 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all h-[460px] flex flex-col group relative"
    >
      <Link to={`/product/${product.id}`} className="block relative h-64 overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
          <button 
            onClick={handleAddToCart}
            className="p-4 bg-orange-600 rounded-full text-white shadow-xl hover:bg-orange-500 active:scale-90 transition-all font-bold flex items-center gap-2"
          >
            <PlusCircle size={24} />
            <span>Add to Cart</span>
          </button>
        </div>
        <div className="absolute top-4 left-4 flex gap-2">
           <span className="px-3 py-1 bg-white/90 backdrop-blur text-slate-800 rounded-full text-xs font-black shadow-lg">
             -{Math.round(product.discountPercentage)}% Off
           </span>
        </div>
      </Link>

      <div className="p-6 flex flex-col flex-grow justify-between bg-white dark:bg-slate-800">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase tracking-widest font-black text-orange-500 opacity-60">
              {product.category}
            </span>
            <div className="flex items-center gap-1.5 text-yellow-500">
               <Star size={14} fill="currentColor" />
               <span className="text-xs font-black text-slate-600 dark:text-slate-400">{product.rating}</span>
            </div>
          </div>
          <h3 className="text-xl font-black mb-3 line-clamp-1 group-hover:text-orange-600 transition-colors">
            {product.title}
          </h3>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-sm line-through text-slate-400 font-bold opacity-60">
              ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
            </span>
            <span className="text-2xl font-black text-slate-900 dark:text-white">
              ${product.price}
            </span>
          </div>
          <Link 
            to={`/product/${product.id}`}
            className="p-3 bg-slate-100 dark:bg-slate-700 rounded-2xl hover:bg-orange-100 dark:hover:bg-orange-900/30 text-orange-600 transition-all"
          >
            <Eye size={20} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
