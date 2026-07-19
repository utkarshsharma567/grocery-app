import React from 'react';

export default function SkeletonLoader({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index} 
          className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm animate-pulse flex flex-col justify-between h-[380px]"
        >
          <div>
            {/* Image Placeholder */}
            <div className="w-full h-44 bg-gray-200 rounded-xl mb-4"></div>
            
            {/* Category Placeholder */}
            <div className="w-1/4 h-4 bg-gray-200 rounded-md mb-2"></div>
            
            {/* Title Placeholder */}
            <div className="w-3/4 h-5 bg-gray-200 rounded-md mb-2"></div>
            
            {/* Rating & Reviews Placeholder */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-12 h-4 bg-gray-200 rounded-md"></div>
              <div className="w-16 h-4 bg-gray-200 rounded-md"></div>
            </div>
          </div>

          {/* Footer Card Placeholder */}
          <div className="flex items-center justify-between mt-auto">
            <div className="w-20 h-6 bg-gray-200 rounded-md"></div>
            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
