import React from 'react';
import { X, BookOpen, ExternalLink } from 'lucide-react';
import { philosophicalTerms } from '../data/philosophicalDictionary';
import { nodes } from '../data/intellectualHistory';

const TermModal = ({ term, onClose, onNavigateToNode }) => {
  if (!term || !philosophicalTerms[term]) return null;

  const termData = philosophicalTerms[term];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6 rounded-t-lg z-10">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2 capitalize">{term}</h2>
              <p className="text-purple-100 text-lg">Philosophical Term</p>
            </div>
            <button 
              onClick={onClose} 
              className="text-white hover:bg-purple-800 rounded p-2 transition-colors"
            >
              <X size={28} />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* General Definition */}
          <section className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen size={20} />
              General Definition
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">{termData.general}</p>
          </section>

          {/* Synopsis */}
          {termData.synopsis && (
            <section className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Overview</h3>
              <p className="text-gray-700 leading-relaxed text-base">{termData.synopsis}</p>
            </section>
          )}

          {/* History */}
          {termData.history && (
            <section className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">History of the Concept</h3>
              <p className="text-gray-700 leading-relaxed text-base">{termData.history}</p>
            </section>
          )}

          {/* First Appearance */}
          {termData.firstAppearance && (
            <section className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">First Appearance</h3>
              <p className="text-gray-700 leading-relaxed text-base">{termData.firstAppearance}</p>
            </section>
          )}

          {/* Thinker-Specific Definitions */}
          <section>
            <h3 className="font-bold text-xl text-gray-800 mb-4">
              Meanings for Different Thinkers
            </h3>
            <div className="space-y-4">
              {termData.definitions.map((def, i) => {
                const thinkerNode = nodes.find(n => n.id === def.thinkerId);
                return (
                  <div 
                    key={i} 
                    className="border rounded-lg p-5 bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-xl font-bold text-gray-800 mb-1">
                          {def.thinker}
                        </h4>
                        {thinkerNode && (
                          <p className="text-sm text-gray-600">{thinkerNode.period}</p>
                        )}
                      </div>
                      {thinkerNode && onNavigateToNode && (
                        <button
                          onClick={() => {
                            onNavigateToNode(thinkerNode);
                            onClose();
                          }}
                          className="text-purple-600 hover:text-purple-800 transition-colors flex items-center gap-1"
                          title={`Navigate to ${def.thinker}`}
                        >
                          <span className="text-sm">View</span>
                          <ExternalLink size={16} />
                        </button>
                      )}
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-gray-700 leading-relaxed text-base mb-3">
                        {def.definition}
                      </p>
                    </div>

                    {def.keyWorks && def.keyWorks.length > 0 && (
                      <div className="mb-3">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Key Works:</p>
                        <div className="flex flex-wrap gap-2">
                          {def.keyWorks.map((work, j) => (
                            <span 
                              key={j}
                              className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full"
                            >
                              {work}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {def.relatedConcepts && def.relatedConcepts.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold text-gray-700 mb-2">Related Concepts:</p>
                        <div className="flex flex-wrap gap-2">
                          {def.relatedConcepts.map((concept, j) => (
                            <span 
                              key={j}
                              className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded-full"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermModal;

