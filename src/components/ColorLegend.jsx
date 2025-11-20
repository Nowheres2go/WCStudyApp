import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { eraColors } from '../data/intellectualHistory';

const ColorLegend = () => {
  const [isOpen, setIsOpen] = useState(false);

  const eraLabels = {
    roots: 'Roots & Proto-Canons',
    classical: 'Classical',
    roman: 'Roman',
    medieval: 'Medieval',
    renaissance: 'Renaissance',
    enlightenment: 'Enlightenment',
    modern: 'Modern',
    contemporary: 'Contemporary'
  };

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-white hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-lg shadow-lg border border-gray-300 flex items-center gap-2 transition-all hover:shadow-xl"
          title="Show color legend"
        >
          <Info size={18} />
          <span className="font-semibold">Legend</span>
        </button>
      ) : (
        <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-300 p-4 min-w-[280px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg text-gray-800">Era Colors</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <div className="space-y-2">
            {Object.entries(eraColors).map(([era, color]) => (
              <div key={era} className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full border-2 border-gray-300 shadow-sm"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {eraLabels[era] || era}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="space-y-2 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-purple-600 rounded-sm" />
                <span>School</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-red-600 rounded-sm transform rotate-45" />
                <span>Movement</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-400 rounded-full border border-white" />
                <span>Has Notes</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorLegend;

