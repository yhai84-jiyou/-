import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <Header 
        isMenuOpen={isMobileMenuOpen} 
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
      />
      
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0 z-10">
           <Sidebar />
        </div>

        {/* Mobile Sidebar Drawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
             <div 
               className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
               onClick={() => setIsMobileMenuOpen(false)} 
             />
             <div className="fixed top-0 left-0 bottom-0 w-64 md:w-80 bg-white shadow-2xl overflow-hidden flex flex-col transform transition-transform">
               <div className="p-4 bg-red-500 text-white font-bold tracking-wider flex items-center justify-between">
                 <span>全部分类</span>
               </div>
               <div className="flex-1 overflow-y-auto">
                 <Sidebar onMobileClose={() => setIsMobileMenuOpen(false)} />
               </div>
             </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 flex flex-col gap-4">
          {/* Main Hero Banner */}
          <div className="w-full h-40 md:h-64 lg:h-[320px] bg-gradient-to-tr from-rose-600 via-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white px-8 py-10 overflow-hidden relative shadow-sm group cursor-pointer hover:shadow-lg transition-shadow">
            {/* Background Texture/Image */}
            <div 
              className="absolute inset-0 mix-blend-overlay opacity-40 bg-cover bg-center group-hover:scale-105 transition-transform duration-1000"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000')" }}
            ></div>
            
            {/* Decorative circles */}
            <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl mix-blend-overlay"></div>
            <div className="absolute bottom-[-30%] left-[-10%] w-64 h-64 bg-orange-400/30 rounded-full blur-2xl mix-blend-overlay"></div>
            
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center sm:items-start text-center sm:text-left w-full h-full justify-center">
              <span className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 tracking-widest shadow-sm inline-block">
                年度会员大促
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-2 tracking-tight drop-shadow-md">
                618 超级盛典
              </h2>
              <p className="text-base md:text-xl font-medium opacity-90 drop-shadow mb-6">
                大牌狂欢，万件夯货每满 300 减 50
              </p>
              <button className="bg-white text-red-600 px-6 py-2.5 rounded-full font-bold text-sm shadow-md hover:bg-gray-50 hover:scale-105 transition-transform pb-2.5 pt-2">
                立即进场选购
              </button>
            </div>
          </div>

          <FilterBar />
          <ProductGrid />
        </div>
      </main>
    </div>
  );
}
