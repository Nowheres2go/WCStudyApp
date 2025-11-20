import React, { useState } from 'react';
import { X, BookOpen, Search } from 'lucide-react';
import { philosophicalTerms, getAllTerms } from '../data/philosophicalDictionary';
import TermModal from './TermModal';

const DictionaryModal = ({ onClose, onNavigateToNode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState(null);
  
  const terms = getAllTerms();
  const filteredTerms = terms.filter(term => 
    term.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-t-lg z-10">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">Philosophical Dictionary</h2>
                <p className="text-purple-100 text-lg">Key terms and their meanings across different thinkers</p>
              </div>
              <button 
                onClick={onClose} 
                className="text-white hover:bg-purple-800 rounded p-2 transition-colors"
              >
                <X size={28} />
              </button>
            </div>
            
            {/* Search */}
            <div className="mt-4 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-purple-300" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for a term..."
                className="w-full pl-10 pr-4 py-2 bg-white bg-opacity-20 border border-purple-300 rounded-lg text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>
          </div>
          
          <div className="p-6">
            {/* Terms Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTerms.map(term => {
                const termData = philosophicalTerms[term];
                return (
                  <button
                    key={term}
                    onClick={() => setSelectedTerm(term)}
                    className="text-left p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border-2 border-purple-200 hover:border-purple-400 hover:shadow-lg transition-all group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen size={18} className="text-purple-600 group-hover:text-purple-800" />
                      <h3 className="font-bold text-lg text-gray-800 capitalize group-hover:text-purple-700">
                        {term}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {termData.general}
                    </p>
                    <div className="mt-2 text-xs text-purple-600 font-semibold">
                      {termData.definitions.length} thinker{termData.definitions.length !== 1 ? 's' : ''} defined
                    </div>
                  </button>
                );
              })}
            </div>
            
            {filteredTerms.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No terms found matching "{searchTerm}"</p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Term Detail Modal */}
      {selectedTerm && (
        <TermModal
          term={selectedTerm}
          onClose={() => setSelectedTerm(null)}
          onNavigateToNode={onNavigateToNode}
        />
      )}
    </>
  );
};

export default DictionaryModal;

