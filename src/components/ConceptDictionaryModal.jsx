import React, { useState } from 'react';
import { X, Lightbulb, Search } from 'lucide-react';
import { conceptDictionary, getAllConcepts } from '../data/conceptDictionary';
import ConceptModal from './ConceptModal';

const ConceptDictionaryModal = ({ onClose, onNavigateToNode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConcept, setSelectedConcept] = useState(null);
  
  const concepts = getAllConcepts();
  const filteredConcepts = concepts.filter(concept => {
    const conceptData = conceptDictionary[concept];
    const searchLower = searchTerm.toLowerCase();
    return (
      concept.toLowerCase().includes(searchLower) ||
      conceptData.definition.toLowerCase().includes(searchLower) ||
      (conceptData.detailedExplanation && conceptData.detailedExplanation.toLowerCase().includes(searchLower))
    );
  });

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6 rounded-t-lg z-10">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">Concept Dictionary</h2>
                <p className="text-indigo-100 text-lg">Key concepts and their detailed explanations</p>
              </div>
              <button 
                onClick={onClose} 
                className="text-white hover:bg-indigo-800 rounded p-2 transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            {/* Search */}
            <div className="mt-4 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-indigo-300" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for a concept..."
                className="w-full pl-10 pr-4 py-2 bg-white bg-opacity-20 border border-indigo-300 rounded-lg text-white placeholder-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>
          </div>
          
          <div className="p-6">
            {/* Concepts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredConcepts.map(concept => {
                const conceptData = conceptDictionary[concept];
                return (
                  <button
                    key={concept}
                    onClick={() => setSelectedConcept(concept)}
                    className="text-left p-4 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb size={18} className="text-indigo-600 group-hover:text-indigo-800" />
                      <h3 className="font-bold text-lg text-gray-800 group-hover:text-indigo-700">
                        {concept}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {conceptData.definition}
                    </p>
                    {conceptData.keyThinkers && conceptData.keyThinkers.length > 0 && (
                      <div className="mt-2 text-xs text-indigo-600 font-semibold">
                        {conceptData.keyThinkers.length} thinker{conceptData.keyThinkers.length !== 1 ? 's' : ''} discussed
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            
            {filteredConcepts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No concepts found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Concept Detail Modal */}
      {selectedConcept && (
        <ConceptModal
          concept={selectedConcept}
          onClose={() => setSelectedConcept(null)}
          onNavigateToNode={onNavigateToNode}
        />
      )}
    </>
  );
};

export default ConceptDictionaryModal;

