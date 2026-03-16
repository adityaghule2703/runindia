import React from 'react';
import { HiArrowSmRight, HiArrowSmLeft } from 'react-icons/hi';

const Pagination = ({ currentPage, totalPages, paginate }) => {
  return (
    <div className="flex justify-center mt-12">
      <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm rounded-xl p-3 border border-gray-100 shadow-sm">
        <button
          onClick={() => paginate(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <HiArrowSmLeft className="w-5 h-5" />
        </button>
        
        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
          let pageNum;
          if (totalPages <= 5) {
            pageNum = i + 1;
          } else if (currentPage <= 3) {
            pageNum = i + 1;
          } else if (currentPage >= totalPages - 2) {
            pageNum = totalPages - 4 + i;
          } else {
            pageNum = currentPage - 2 + i;
          }
          
          return (
            <button
              key={pageNum}
              onClick={() => paginate(pageNum)}
              className={`w-10 h-10 rounded-lg font-medium ${
                currentPage === pageNum
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm'
                  : 'hover:bg-gray-100'
              }`}
            >
              {pageNum}
            </button>
          );
        })}
        
        {totalPages > 5 && (
          <span className="px-2 text-gray-500">...</span>
        )}
        
        <button
          onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <HiArrowSmRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;