import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories, setCategory, setSkip } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, ChevronRight, Filter, Search, LayoutGrid, List, Package } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const { items, categories, status, error, total, limit, skip, currentCategory } = useSelector(
    (state) => state.products
  );
  
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchProducts({ limit, skip, category: currentCategory }));
  }, [dispatch, limit, skip, currentCategory]);

  const handleCategoryChange = (cat) => {
    dispatch(setCategory(cat));
  };

  const handlePageChange = (newSkip) => {
    dispatch(setSkip(newSkip));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit) + 1;

  if (status === 'failed') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-lg animate-bounce">
          <p className="font-bold">Error: {error}</p>
        </div>
        <button 
          onClick={() => dispatch(fetchProducts({ limit, skip, category: currentCategory }))}
          className="px-6 py-2 bg-orange-600 text-white rounded-full hover:bg-orange-700 transition-all font-semibold shadow-lg shadow-orange-600/20"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 px-8 py-16 md:px-16 md:py-24 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 bg-orange-500 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-4 py-1 bg-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
            Exclusive Deals This Week
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
            Premium Goods for <br />
            <span className="text-orange-500">Every Lifestyle.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-lg font-medium leading-relaxed">
            Shop the latest trends in electronics, fashion, and home essentials. Quality guaranteed, delivered to your door.
          </p>

        </div>
      </section>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
        {/* sidebar filters */}
        <aside className="space-y-8 sticky top-24 h-fit">
          <div className="flex items-center gap-2 mb-6">
            <Search size={24} className="text-orange-600" />
            <h2 className="text-xl font-black">Categories</h2>
          </div>
          
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleCategoryChange('')}
              className={`text-left px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
                currentCategory === '' 
                  ? 'bg-orange-600 text-white shadow-xl shadow-orange-600/20 translate-x-2'
                  : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug || cat}
                onClick={() => handleCategoryChange(cat.slug || cat)}
                className={`text-left px-5 py-3 rounded-2xl text-sm font-bold transition-all capitalize ${
                  currentCategory === (cat.slug || cat)
                    ? 'bg-orange-600 text-white shadow-xl shadow-orange-600/20 translate-x-2'
                    : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat.name || (typeof cat === 'string' ? cat.replace(/-/g, ' ') : cat)}
              </button>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="space-y-12">
          {status === 'loading' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-slate-100 dark:bg-slate-800 rounded-3xl h-[420px] animate-pulse"></div>
              ))}
            </div>
          ) : (
            <>
              {items.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-slate-500 gap-4">
                  <Package size={64} className="opacity-20" />
                  <p className="font-bold text-xl">No products found in this category.</p>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-12 border-t dark:border-slate-800">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => handlePageChange(skip - limit)}
                    className="p-3 rounded-2xl bg-white dark:bg-slate-800 border dark:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-orange-500 transition-all shadow-sm"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <span className="text-lg font-black bg-orange-100 dark:bg-orange-900/30 px-6 py-2 rounded-2xl text-orange-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(skip + limit)}
                    className="p-3 rounded-2xl bg-white dark:bg-slate-800 border dark:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-orange-500 transition-all shadow-sm"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
