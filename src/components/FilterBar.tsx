import React from 'react';
import { ArrowDownAZ, Flame, Clock, SlidersHorizontal } from 'lucide-react';

export default function FilterBar() {
  return (
    <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] p-4 lg:p-2 mb-2">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Left Side: Sort Tabs */}
        <div className="flex items-center space-x-1 lg:space-x-2">
          <button className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-md transition-colors hover:bg-red-600">
            综合排序
          </button>
          
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors flex items-center gap-1 group">
            <Flame size={14} className="text-gray-400 group-hover:text-red-500" />
            销量
          </button>
          
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors flex items-center gap-1">
            <span className="flex flex-col justify-center gap-[2px]">
              <span className="border-[4px] border-b-gray-400 border-x-transparent border-t-transparent w-0 h-0"></span>
              <span className="border-[4px] border-t-gray-400 border-x-transparent border-b-transparent w-0 h-0"></span>
            </span>
            价格
          </button>
          
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors flex items-center gap-1 group hidden sm:flex">
            <Clock size={14} className="text-gray-400 group-hover:text-red-500" />
            新品
          </button>
        </div>

        {/* Right Side: Filters */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-md">
             <input type="text" placeholder="¥ 最小价" className="w-16 outline-none text-xs text-center text-gray-600" />
             <span className="text-gray-300">-</span>
             <input type="text" placeholder="¥ 最大价" className="w-16 outline-none text-xs text-center text-gray-600" />
          </div>
          
          <label className="flex items-center gap-1.5 cursor-pointer text-sm text-gray-600 hover:text-red-500">
            <input type="checkbox" className="w-4 h-4 rounded text-red-500 focus:ring-red-500 outline-none border-gray-300 accent-red-500" />
            <span>京东物流</span>
          </label>
          <label className="flex items-center gap-1.5 cursor-pointer text-sm text-gray-600 hover:text-red-500">
            <input type="checkbox" className="w-4 h-4 rounded text-red-500 focus:ring-red-500 outline-none border-gray-300 accent-red-500" />
            <span>仅看有货</span>
          </label>
        </div>
        
      </div>
    </div>
  );
}
