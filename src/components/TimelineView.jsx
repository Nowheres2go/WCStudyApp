import React, { useMemo, useRef, useState } from 'react';
import { nodes, eraColors } from '../data/intellectualHistory';

const TimelineView = ({ isOpen, onClose, onNodeClick }) => {
  const timelineRef = useRef(null);
  const [selectedEra, setSelectedEra] = useState(null);

  // Extract year from period string
  const extractYear = (period) => {
    if (!period) return 0;
    const yearMatch = period.match(/(\d+)/);
    if (yearMatch) {
      let year = parseInt(yearMatch[1]);
      if (period.includes('BCE') || period.includes('BC')) {
        year = -year;
      }
      return year;
    }
    return 0;
  };

  // Organize nodes by year
  const timelineData = useMemo(() => {
    const data = {};
    nodes.forEach(node => {
      const year = extractYear(node.period);
      if (!data[year]) {
        data[year] = [];
      }
      data[year].push(node);
    });
    return data;
  }, []);

  const years = Object.keys(timelineData).map(Number).sort((a, b) => a - b);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const yearRange = maxYear - minYear;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Timeline View</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <div className="relative" style={{ minHeight: '600px' }}>
            {/* Timeline Line */}
            <div className="absolute left-20 top-0 bottom-0 w-1 bg-gray-300" />

            {/* Timeline Items */}
            <div className="space-y-8">
              {years.map(year => {
                const nodesForYear = timelineData[year];
                const era = nodesForYear[0]?.era;
                const color = era ? eraColors[era] : '#6b7280';
                const position = ((year - minYear) / yearRange) * 100;

                return (
                  <div
                    key={year}
                    className="relative flex items-start gap-4"
                    style={{ marginTop: `${position * 0.5}px` }}
                  >
                    {/* Year Label */}
                    <div className="w-20 text-right font-semibold text-gray-700">
                      {year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`}
                    </div>

                    {/* Timeline Dot */}
                    <div
                      className="absolute left-16 w-4 h-4 rounded-full border-2 border-white shadow-md z-10"
                      style={{ backgroundColor: color, marginTop: '4px' }}
                    />

                    {/* Nodes */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {nodesForYear.map(node => (
                        <button
                          key={node.id}
                          onClick={() => onNodeClick(node)}
                          className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
                        >
                          <div className="font-semibold text-gray-800">{node.name}</div>
                          {node.period && (
                            <div className="text-sm text-gray-500">{node.period}</div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineView;

