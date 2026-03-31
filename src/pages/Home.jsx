import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, fetchCategories, setCategory, setSkip } from '../redux/slices/productSlice';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, ChevronRight, Filters, Search, LayoutGrid, List } from 'lucide-react';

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
          className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all font-semibold shadow-lg shadow-indigo-600/20"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-indigo-900 p-8 md:p-16 text-white shadow-2xl">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-96 h-96 bg-indigo-400 rounded-full blur-[100px] opacity-30"></div>
        
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-white/10">
            Season Sale Is Live
          </span>
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
            Discover Your <span className="text-indigo-400">Next Favorite</span> Item
          </h1>
          <p className="text-lg text-indigo-100/80 mb-8 max-w-lg">
            Curated collections of premium products from across the globe. Seamless shopping experience, just for you.
          </p>
          <button className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black text-lg hover:bg-slate-100 transition-all shadow-xl active:scale-95">
            Shop Collections
          </button>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12">
        {/* sidebar filters */}
        <aside className="space-y-8 sticky top-24 h-fit">
          <div className="flex items-center gap-2 mb-6">
            <Search size={24} className="text-indigo-600" />
            <h2 className="text-xl font-black">Categories</h2>
          </div>
          
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleCategoryChange('')}
              className={`text-left px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
                currentCategory === '' 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 translate-x-2'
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
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 translate-x-2'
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
                    className="p-3 rounded-2xl bg-white dark:bg-slate-800 border dark:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-indigo-500 transition-all shadow-sm"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <span className="text-lg font-black bg-indigo-100 dark:bg-indigo-900/30 px-6 py-2 rounded-2xl text-indigo-600">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => handlePageChange(skip + limit)}
                    className="p-3 rounded-2xl bg-white dark:bg-slate-800 border dark:border-slate-700 disabled:opacity-30 disabled:cursor-not-allowed hover:border-indigo-500 transition-all shadow-sm"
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
