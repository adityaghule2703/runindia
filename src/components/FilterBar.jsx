import React from 'react';

const FilterBar = ({ activeFilter, setActiveFilter }) => {
  const filters = [
    { key: 'all', label: 'All Events' },
    { key: '5k', label: '5K Runs' },
    { key: '10k', label: '10K Runs' },
    { key: 'half-marathon', label: 'Half Marathons' },
    { key: 'marathon', label: 'Marathons' },
    { key: 'ultra', label: 'Ultra Marathons' },
    { key: 'trail', label: 'Trail Runs' }
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {filters.map((filter) => (
        <button
          key={filter.key}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeFilter === filter.key 
              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md' 
              : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300'
          }`}
          onClick={() => setActiveFilter(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;