import React, { useState } from 'react';
import { categories } from '../data';
import { ChevronRight } from 'lucide-react';

interface SidebarProps {
  onMobileClose?: () => void;
}

export default function Sidebar({ onMobileClose }: SidebarProps) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  return (
    <div className="h-full bg-white lg:rounded-xl lg:shadow-[0_2px_10px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col relative group">
      <div className="bg-red-500 text-white px-4 py-3 font-semibold tracking-wide text-sm hidden lg:block">
        全部分类
      </div>
      
      <div className="flex-1 overflow-y-auto py-2">
        <ul className="relative">
          {categories.map((category, index) => (
            <li 
              key={index}
              className="lg:hover:bg-red-50 transition-colors"
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <a 
                href="#" 
                className="flex items-center justify-between px-4 py-2.5 lg:py-2 text-gray-700 hover:text-red-500 cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  if (onMobileClose) onMobileClose();
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[15px] lg:text-sm font-medium">{category.name}</span>
                </div>
                <ChevronRight size={14} className="text-gray-400 group-hover:text-red-400 hidden lg:block" />
              </a>
              
              {/* Desktop Hover Sub-menu panel */}
              {activeCategory === index && (
                <div className="hidden lg:block absolute left-full top-0 ml-[1px] w-[500px] min-h-[400px] bg-white shadow-xl rounded-r-xl border border-gray-100 z-50 p-6">
                  <div className="flex flex-wrap gap-4">
                    {category.sub.map((subItem, sIdx) => (
                      <a 
                        key={sIdx} 
                        href="#" 
                        className="text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 px-3 py-1.5 rounded transition-colors"
                      >
                        {subItem}
                      </a>
                    ))}
                  </div>
                  {/* Additional placeholder sections for megamenu look */}
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-400 uppercase mb-4">热门品牌</h4>
                    <div className="flex gap-4">
                      <div className="w-16 h-8 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-500">Brand 1</div>
                      <div className="w-16 h-8 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-500">Brand 2</div>
                      <div className="w-16 h-8 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-500">Brand 3</div>
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}
