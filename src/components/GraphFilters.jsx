import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import { eraColors } from '../data/intellectualHistory';

const GraphFilters = ({ onFilterChange, nodes }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEras, setSelectedEras] = useState(new Set(Object.keys(eraColors)));
  const [showSchools, setShowSchools] = useState(true);
  const [showMovements, setShowMovements] = useState(true);
  const [showThinkers, setShowThinkers] = useState(true);

  const eras = Object.keys(eraColors);
  const schools = nodes.filter(n => n.isSchool).length;
  const movements = nodes.filter(n => n.isMovement).length;
  const thinkers = nodes.filter(n => !n.isSchool && !n.isMovement).length;

  const handleEraToggle = (era) => {
    const newSelected = new Set(selectedEras);
    if (newSelected.has(era)) {
      newSelected.delete(era);
    } else {
      newSelected.add(era);
    }
    setSelectedEras(newSelected);
    applyFilters(newSelected, showSchools, showMovements, showThinkers);
  };

  const handleTypeToggle = (type) => {
    let newShowSchools = showSchools;
    let newShowMovements = showMovements;
    let newShowThinkers = showThinkers;

    if (type === 'schools') {
      newShowSchools = !showSchools;
      setShowSchools(newShowSchools);
    } else if (type === 'movements') {
      newShowMovements = !showMovements;
      setShowMovements(newShowMovements);
    } else if (type === 'thinkers') {
      newShowThinkers = !showThinkers;
      setShowThinkers(newShowThinkers);
    }

    applyFilters(selectedEras, newShowSchools, newShowMovements, newShowThinkers);
  };

  const applyFilters = (eras, schools, movements, thinkers) => {
    if (onFilterChange) {
      onFilterChange({
        eras: Array.from(eras),
        showSchools: schools,
        showMovements: movements,
        showThinkers: thinkers
      });
    }
  };

  const resetFilters = () => {
    setSelectedEras(new Set(Object.keys(eraColors)));
    setShowSchools(true);
    setShowMovements(true);
    setShowThinkers(true);
    applyFilters(new Set(Object.keys(eraColors)), true, true, true);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-20 right-4 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg z-40 flex items-center gap-2"
      >
        <Filter size={18} />
        Filters
      </button>

      {isOpen && (
        <div className="fixed top-32 right-4 bg-white border-2 border-gray-300 rounded-lg shadow-xl p-4 z-40 w-64">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-gray-800">Filter Graph</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-600 hover:text-gray-800"
            >
              <X size={20} />
            </button>
          </div>

          {/* Era Filters */}
          <div className="mb-4">
            <h4 className="font-semibold text-sm text-gray-700 mb-2">Eras</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {eras.map(era => (
                <label key={era} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedEras.has(era)}
                    onChange={() => handleEraToggle(era)}
                    className="mr-2"
                  />
                  <span
                    className="inline-block w-3 h-3 rounded-sm mr-2 border border-gray-300"
                    style={{ backgroundColor: eraColors[era] }}
                  ></span>
                  <span className="text-sm text-gray-700 capitalize">
                    {era.replace(/_/g, ' ')}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Type Filters */}
          <div className="mb-4">
            <h4 className="font-semibold text-sm text-gray-700 mb-2">Node Types</h4>
            <div className="space-y-2">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showThinkers}
                  onChange={() => handleTypeToggle('thinkers')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Thinkers ({thinkers})</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showSchools}
                  onChange={() => handleTypeToggle('schools')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Schools ({schools})</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={showMovements}
                  onChange={() => handleTypeToggle('movements')}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Movements ({movements})</span>
              </label>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={resetFilters}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded font-semibold text-sm transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}
    </>
  );
};

export default GraphFilters;

