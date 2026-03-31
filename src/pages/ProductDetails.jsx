import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import axios from 'axios';
import { ShoppingCart, Star, StarHalf, Truck, ShieldCheck, RefreshCcw, ChevronRight, PackageCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(response.data);
        setMainImage(response.data.thumbnail);
        setLoading(false);
      } catch (err) {
        setError(err.message || 'Failed to fetch product details');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="font-black text-slate-500 animate-pulse uppercase tracking-widest text-xs">Loading Excellence...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 text-center px-4">
        <div className="p-10 bg-red-50 dark:bg-red-900/10 rounded-[3rem] border-4 border-dashed border-red-200 dark:border-red-800">
           <Zap size={64} className="text-red-500 mb-6 mx-auto" />
           <h2 className="text-3xl font-black text-red-600 mb-2">Something Went Wrong</h2>
           <p className="text-xl text-slate-500 font-bold mb-8 max-w-sm">{error}</p>
           <Link to="/" className="inline-flex px-10 py-5 bg-indigo-600 text-white font-black rounded-3xl shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all uppercase tracking-widest text-sm">
             Back to Catalog
           </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12 mb-24">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-3 text-sm font-black uppercase tracking-widest">
        <Link to="/" className="text-slate-400 hover:text-indigo-600 transition-colors">Catalog</Link>
        <ChevronRight size={16} className="text-slate-300" />
        <span className="text-indigo-600">{product.category}</span>
        <ChevronRight size={16} className="text-slate-300" />
        <span className="text-slate-400 truncate max-w-[200px]">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Gallery */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-[3rem] overflow-hidden bg-white dark:bg-slate-800 border-4 border-white dark:border-slate-700 shadow-2xl relative group"
          >
            <img src={mainImage} alt={product.title} className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute top-8 left-8">
              <span className="px-4 py-2 bg-indigo-600 text-white rounded-full text-xs font-black shadow-xl uppercase tracking-widest">
                -{Math.round(product.discountPercentage)}% OFF
              </span>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-4 gap-4">
            {(product.images || [product.thumbnail]).map((img, i) => (
              <button 
                key={i}
                onClick={() => setMainImage(img)}
                className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all p-2 ${
                  mainImage === img ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`${product.title} gallery ${i}`} className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="px-4 py-1.5 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-200 dark:border-indigo-800">
                {product.brand || 'Premium Brand'}
              </span>
              <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full border border-yellow-200 dark:border-yellow-900/50">
                 <Star size={16} fill="currentColor" />
                 <span className="text-sm font-black">{product.rating}</span>
                 <span className="text-xs text-slate-400"> (128 reviews)</span>
              </div>
            </div>
            <h1 className="text-5xl font-black mb-6 leading-tight text-slate-900 dark:text-white">{product.title}</h1>
            <p className="text-lg text-slate-500 font-bold max-w-xl leading-relaxed">{product.description}</p>
          </div>

          <div className="border-y dark:border-slate-800 py-8 space-y-4">
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-black text-slate-900 dark:text-white">${product.price}</span>
              <span className="text-2xl text-slate-400 line-through font-bold opacity-50">
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
              </span>
            </div>
            <p className="text-sm font-black text-green-500 bg-green-50 dark:bg-green-900/20 px-4 py-1.5 rounded-full inline-block border border-green-200 dark:border-green-900/30">
               Only {product.stock} units left in stock!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
             <button 
              onClick={() => dispatch(addToCart(product))}
              className="px-10 py-6 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-3xl shadow-2xl shadow-indigo-600/30 transition-all active:scale-95 flex items-center justify-center gap-4 text-xl group"
             >
               <ShoppingCart size={28} className="group-hover:rotate-12 transition-transform" />
               <span>Add To Cart</span>
             </button>
             <button className="px-10 py-6 bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-black rounded-3xl shadow-xl hover:bg-slate-800 transition-all active:scale-95 disabled:opacity-50">
               Buy Now
             </button>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border dark:border-slate-800">
               <Truck className="text-indigo-600" size={24} />
               <div className="flex flex-col">
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400">Shipping</span>
                 <span className="text-sm font-bold">Fast Delivery</span>
               </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border dark:border-slate-800">
               <ShieldCheck className="text-indigo-600" size={24} />
               <div className="flex flex-col">
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400">Warranty</span>
                 <span className="text-sm font-bold">2 Year Plan</span>
               </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border dark:border-slate-800">
               <RefreshCcw className="text-indigo-600" size={24} />
               <div className="flex flex-col">
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400">Returns</span>
                 <span className="text-sm font-bold">14-Day Policy</span>
               </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetails;
