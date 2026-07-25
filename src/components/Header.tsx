import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X, User } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export default function Header({ onMenuToggle, isMenuOpen }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white sticky top-0 z-40 border-b border-gray-100 shadow-sm">
      {/* Top utility bar - visible on desktop */}
      <div className="hidden lg:block bg-gray-100 text-gray-500 text-xs py-1.5">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex space-x-4">
            <a href="#" className="hover:text-red-500 transition-colors">用户登录</a>
            <a href="#" className="hover:text-red-500 transition-colors">免费注册</a>
          </div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-red-500 transition-colors">我的订单</a>
            <a href="#" className="hover:text-red-500 transition-colors">客户服务</a>
            <a href="#" className="hover:text-red-500 transition-colors">网站导航</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 lg:gap-8">
        
        {/* Mobile Menu Button & Logo */}
        <div className="flex items-center gap-3 lg:gap-0">
          <button 
            className="p-1 -ml-1 text-gray-600 lg:hidden hover:bg-gray-100 rounded-md transition-colors"
            onClick={onMenuToggle}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="flex-shrink-0 flex flex-col justify-center">
            <span className="text-2xl md:text-3xl font-extrabold text-red-600 tracking-tighter leading-none select-none">
              MOCKMALL
            </span>
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest hidden md:block">
              Premium E-Commerce
            </span>
          </div>
        </div>

        {/* Search Bar - Expands */}
        <div className="flex-1 max-w-3xl flex items-center hidden md:flex">
          <div className="flex w-full relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="搜索热门商品、品牌..."
              className="w-full h-11 pl-4 pr-12 rounded-l-full border-2 border-red-500 outline-none focus:ring-0 text-sm transition-all"
            />
            <button className="h-11 px-6 md:px-8 bg-red-500 hover:bg-red-600 transition-colors text-white font-medium rounded-r-full flex items-center justify-center">
              搜索
            </button>
            <Search className="absolute right-[90px] md:right-[110px] top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
          </div>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2 md:gap-4 flex-shrink-0">
          {/* Mobile Search Icon */}
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors md:hidden">
            <Search size={22} />
          </button>
          
          <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors lg:hidden">
            <User size={22} />
          </button>
          
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors md:border border-gray-200 md:hover:border-red-200 md:px-4 md:flex md:items-center md:gap-2">
            <ShoppingCart size={22} className="md:text-red-500" />
            <span className="hidden md:block text-sm font-medium">我的购物车</span>
            <span className="absolute top-0 right-0 md:top-auto md:right-auto md:relative md:-ml-1 bg-red-500 text-white text-[10px] font-bold h-4 w-4 md:h-5 md:w-5 flex items-center justify-center rounded-full border border-white">
              3
            </span>
          </button>
        </div>
      </div>
      
      {/* Mobile Search Bar - Revealed on very small screens if needed, skipping for cleaner look, but we can keep it inside drawer or simplified */}
    </header>
  );
}
