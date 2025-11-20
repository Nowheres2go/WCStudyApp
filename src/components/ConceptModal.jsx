import React from 'react';
import { X, BookOpen, ExternalLink, Lightbulb } from 'lucide-react';
import { conceptDictionary } from '../data/conceptDictionary';
import { nodes } from '../data/intellectualHistory';

const ConceptModal = ({ concept, onClose, onNavigateToNode }) => {
  if (!concept || !conceptDictionary[concept]) return null;

  const conceptData = conceptDictionary[concept];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white p-6 rounded-t-lg z-10">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{concept}</h2>
              <p className="text-indigo-100 text-lg">Concept</p>
            </div>
            <button 
              onClick={onClose} 
              className="text-white hover:bg-indigo-800 rounded p-2 transition-colors"
            >
              <X size={28} />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Definition */}
          <section className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen size={20} />
              Definition
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">{conceptData.definition}</p>
          </section>

          {/* Detailed Explanation */}
          {conceptData.detailedExplanation && (
            <section className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
                <Lightbulb size={20} />
                Detailed Explanation
              </h3>
              <p className="text-gray-700 leading-relaxed text-base whitespace-pre-line">{conceptData.detailedExplanation}</p>
            </section>
          )}

          {/* Key Thinkers */}
          {conceptData.keyThinkers && conceptData.keyThinkers.length > 0 && (
            <section>
              <h3 className="font-bold text-xl text-gray-800 mb-4">
                Key Thinkers
              </h3>
              <div className="space-y-4">
                {conceptData.keyThinkers.map((thinker, i) => {
                  const thinkerNode = nodes.find(n => n.id === thinker.thinkerId);
                  return (
                    <div 
                      key={i} 
                      className="border rounded-lg p-5 bg-gradient-to-r from-gray-50 to-white hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-xl font-bold text-gray-800 mb-1">
                            {thinker.thinker}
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
                            className="text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
                            title={`Navigate to ${thinker.thinker}`}
                          >
                            <span className="text-sm">View</span>
                            <ExternalLink size={16} />
                          </button>
                        )}
                      </div>
                      
                      <p className="text-gray-700 leading-relaxed mb-3">{thinker.howUsed}</p>
                      
                      {thinker.keyWorks && thinker.keyWorks.length > 0 && (
                        <div className="mb-3">
                          <p className="text-sm font-semibold text-gray-600 mb-1">Key Works:</p>
                          <p className="text-sm text-gray-700">{thinker.keyWorks.join(', ')}</p>
                        </div>
                      )}
                      
                      {thinker.specificDetails && (
                        <div className="mt-3 pt-3 border-t border-gray-200">
                          <p className="text-sm text-gray-600 italic">{thinker.specificDetails}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* First Appearance */}
          {conceptData.firstAppearance && (
            <section className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">First Appearance</h3>
              <p className="text-gray-700 leading-relaxed text-base">{conceptData.firstAppearance}</p>
            </section>
          )}

          {/* Historical Development */}
          {conceptData.historicalDevelopment && (
            <section className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Historical Development</h3>
              <p className="text-gray-700 leading-relaxed text-base">{conceptData.historicalDevelopment}</p>
            </section>
          )}

          {/* Related Concepts */}
          {conceptData.relatedConcepts && conceptData.relatedConcepts.length > 0 && (
            <section className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Related Concepts</h3>
              <div className="flex flex-wrap gap-2">
                {conceptData.relatedConcepts.map((related, i) => (
                  <span 
                    key={i}
                    className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {related}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Works Where Appears */}
          {conceptData.worksWhereAppears && conceptData.worksWhereAppears.length > 0 && (
            <section className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Works Where This Concept Appears</h3>
              <ul className="list-disc list-inside space-y-1">
                {conceptData.worksWhereAppears.map((work, i) => (
                  <li key={i} className="text-gray-700 text-base">{work}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Prerequisites */}
          {conceptData.prerequisites && conceptData.prerequisites.length > 0 && (
            <section className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Prerequisites</h3>
              <ul className="list-disc list-inside space-y-1">
                {conceptData.prerequisites.map((prereq, i) => (
                  <li key={i} className="text-gray-700 text-base">{prereq}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Importance */}
          {conceptData.importance && (
            <section className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
              <h3 className="font-bold text-xl text-gray-800 mb-3">Importance</h3>
              <p className="text-gray-700 leading-relaxed text-base">{conceptData.importance}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConceptModal;

