import React, { useState } from 'react';
import { BookOpen, X, Search } from 'lucide-react';
import { readingPlans } from '../data/readingPlans';
import { nodes } from '../data/intellectualHistory';

const ReadingPlanSelector = ({ onSelectPlan }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const availablePlans = Object.keys(readingPlans);
  const filteredPlans = availablePlans.filter(planKey => {
    const plan = readingPlans[planKey];
    const thinkerNode = nodes.find(n => n.id === plan.targetThinker);
    return plan.targetThinkerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
           (thinkerNode && thinkerNode.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
           plan.description.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
      >
        <BookOpen size={20} />
        Reading Plans
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-t-lg">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Choose a Reading Plan</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-green-800 rounded p-2"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-200" size={20} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search for a thinker..."
                  className="w-full pl-10 pr-4 py-2 border border-green-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-green-50 text-green-900"
                />
              </div>
            </div>

            <div className="p-6 space-y-3">
              {filteredPlans.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No reading plans found matching your search.</p>
              ) : (
                filteredPlans.map(planKey => {
                  const plan = readingPlans[planKey];
                  const thinkerNode = nodes.find(n => n.id === plan.targetThinker);
                  const totalThinkers = plan.sections.reduce((total, section) => total + section.thinkers.length, 0);
                  const totalWorks = plan.sections.reduce((total, section) => 
                    total + section.thinkers.reduce((sum, thinker) => sum + thinker.works.length, 0), 0
                  );
                  
                  return (
                    <button
                      key={planKey}
                      onClick={() => {
                        onSelectPlan(planKey);
                        setIsOpen(false);
                      }}
                      className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
                    >
                      <h3 className="font-bold text-lg text-gray-800 mb-1">
                        Understanding {plan.targetThinkerName}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{plan.description}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span>{plan.sections.length} sections</span>
                        <span>•</span>
                        <span>{totalThinkers} thinkers</span>
                        <span>•</span>
                        <span>{totalWorks} works</span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ReadingPlanSelector;

