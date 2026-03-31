import { Link } from 'react-router-dom';
import { Package, Instagram, Twitter, Facebook, ArrowUpRight, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t dark:border-slate-800 pt-16 pb-8 transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 px-4">
          <div className="space-y-6">
             <Link to="/" className="flex items-center gap-2">
                <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg">
                  <Package size={28} />
                </div>
                <span className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  LuminaStore
                </span>
             </Link>
             <p className="text-lg text-slate-500 font-bold max-w-xs leading-relaxed capitalize">
               Elevating your digital shopping experience with curated premium collections and lightning-fast logistics.
             </p>
             <div className="flex items-center gap-4">
               {[Instagram, Twitter, Facebook, Github].map((Icon, i) => (
                 <a key={i} href="#" className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-500 hover:bg-indigo-600 hover:text-white transition-all hover:-translate-y-2 group shadow-sm">
                   <Icon size={20} />
                 </a>
               ))}
             </div>
          </div>

          <div className="space-y-8">
             <h4 className="text-xl font-black text-slate-900 dark:text-white">Shop Explore</h4>
             <ul className="space-y-4">
               {['All Products', 'Featured', 'Categories', 'Premium Drops', 'New Arrivals'].map((link, i) => (
                 <li key={i}>
                   <Link to="/" className="text-slate-500 hover:text-indigo-600 font-bold flex items-center gap-2 group transition-all">
                     <span>{link}</span>
                     <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                   </Link>
                 </li>
               ))}
             </ul>
          </div>

          <div className="space-y-8">
             <h4 className="text-xl font-black text-slate-900 dark:text-white">Customer Hub</h4>
             <ul className="space-y-4">
               {['Order Tracking', 'Shipping Policy', 'Returns & Refunds', 'Legal & Terms', 'Privacy Privacy'].map((link, i) => (
                 <li key={i}>
                   <Link to="/" className="text-slate-500 hover:text-indigo-600 font-bold flex items-center gap-2 group transition-all">
                     <span>{link}</span>
                     <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                   </Link>
                 </li>
               ))}
             </ul>
          </div>

          <div className="space-y-10">
             <div className="bg-indigo-50 dark:bg-indigo-900/10 p-8 rounded-[2.5rem] border border-indigo-100 dark:border-slate-700 shadow-inner group">
               <h4 className="text-xl font-black text-slate-900 dark:text-white mb-4">Join Newsletter</h4>
               <p className="text-sm font-bold text-slate-500 mb-6">Stay ahead with priority access to exclusive drops and insider deals.</p>
               <div className="flex gap-4">
                 <input 
                  type="email" 
                  placeholder="hello@lumina.shop" 
                  className="w-full bg-white dark:bg-slate-800 border-2 border-transparent focus:border-indigo-600 rounded-2xl px-5 py-3 font-bold outline-none text-sm shadow-sm"
                 />
               </div>
               <button className="w-full mt-4 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-xl shadow-indigo-600/20 active:scale-95 transition-all">Sign Up Priority</button>
             </div>
          </div>
        </div>

        <div className="pt-8 border-t dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-sm font-bold text-slate-400">© 2026 LuminaStore. Developed with ❤️ by Antigravity AI.</p>
           <div className="flex items-center gap-8 text-xs font-black uppercase tracking-widest text-slate-400">
             <a href="#" className="hover:text-indigo-600 transition-colors">Term of use</a>
             <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-indigo-600 transition-colors">Cookie Manager</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
