import React, { useState, useMemo } from 'react';
import { nodes } from '../data/intellectualHistory';
import { X, Search, Users, GitBranch, BookOpen, Lightbulb } from 'lucide-react';

const ComparisonView = ({ isOpen, onClose }) => {
  const [node1Id, setNode1Id] = useState('');
  const [node2Id, setNode2Id] = useState('');
  const [search1, setSearch1] = useState('');
  const [search2, setSearch2] = useState('');

  const node1 = useMemo(() => nodes.find(n => n.id === node1Id), [node1Id]);
  const node2 = useMemo(() => nodes.find(n => n.id === node2Id), [node2Id]);

  // Calculate comparison data
  const comparisonData = useMemo(() => {
    if (!node1 || !node2) return null;

    // Shared influences
    const node1InfluencedByIds = new Set((node1.influencedBy || []).map(i => i.id));
    const node2InfluencedByIds = new Set((node2.influencedBy || []).map(i => i.id));
    const sharedInfluences = (node1.influencedBy || [])
      .filter(influence => node2InfluencedByIds.has(influence.id))
      .map(influence => {
        const node2Influence = (node2.influencedBy || []).find(i => i.id === influence.id);
        return {
          id: influence.id,
          name: influence.name,
          how1: influence.how,
          how2: node2Influence?.how || ''
        };
      });

    // Divergences - influences unique to each
    const uniqueToNode1 = (node1.influencedBy || [])
      .filter(influence => !node2InfluencedByIds.has(influence.id));
    const uniqueToNode2 = (node2.influencedBy || [])
      .filter(influence => !node1InfluencedByIds.has(influence.id));

    // Similar concepts (from works' keyConcepts)
    const node1Concepts = new Set();
    const node2Concepts = new Set();
    
    (node1.works || []).forEach(work => {
      if (work.keyConcepts) {
        work.keyConcepts.forEach(concept => node1Concepts.add(concept.toLowerCase()));
      }
    });
    
    (node2.works || []).forEach(work => {
      if (work.keyConcepts) {
        work.keyConcepts.forEach(concept => node2Concepts.add(concept.toLowerCase()));
      }
    });

    const similarConcepts = Array.from(node1Concepts)
      .filter(concept => node2Concepts.has(concept))
      .map(concept => {
        // Find original casing from works
        const node1Concept = (node1.works || [])
          .flatMap(w => w.keyConcepts || [])
          .find(c => c.toLowerCase() === concept);
        return node1Concept || concept;
      });

    const uniqueConcepts1 = Array.from(node1Concepts)
      .filter(concept => !node2Concepts.has(concept))
      .map(concept => {
        const original = (node1.works || [])
          .flatMap(w => w.keyConcepts || [])
          .find(c => c.toLowerCase() === concept);
        return original || concept;
      });

    const uniqueConcepts2 = Array.from(node2Concepts)
      .filter(concept => !node1Concepts.has(concept))
      .map(concept => {
        const original = (node2.works || [])
          .flatMap(w => w.keyConcepts || [])
          .find(c => c.toLowerCase() === concept);
        return original || concept;
      });

    // Works comparison
    const node1WorkTitles = new Set((node1.works || []).map(w => w.title.toLowerCase()));
    const node2WorkTitles = new Set((node2.works || []).map(w => w.title.toLowerCase()));
    
    // Find works with similar themes (by checking if summaries share keywords)
    const similarWorks = [];
    (node1.works || []).forEach(work1 => {
      (node2.works || []).forEach(work2 => {
        const summary1 = (work1.summary || '').toLowerCase();
        const summary2 = (work2.summary || '').toLowerCase();
        const commonWords = summary1.split(/\s+/).filter(word => 
          word.length > 4 && summary2.includes(word)
        );
        if (commonWords.length >= 3) {
          similarWorks.push({
            work1: work1.title,
            work2: work2.title,
            commonThemes: commonWords.slice(0, 5)
          });
        }
      });
    });

    return {
      sharedInfluences,
      uniqueToNode1,
      uniqueToNode2,
      similarConcepts,
      uniqueConcepts1,
      uniqueConcepts2,
      similarWorks
    };
  }, [node1, node2]);

  const filteredNodes1 = useMemo(() => {
    if (!search1) return [];
    const search = search1.toLowerCase();
    return nodes.filter(n => 
      n.name.toLowerCase().includes(search) && 
      n.id !== node2Id
    ).slice(0, 10);
  }, [search1, node2Id]);

  const filteredNodes2 = useMemo(() => {
    if (!search2) return [];
    const search = search2.toLowerCase();
    return nodes.filter(n => 
      n.name.toLowerCase().includes(search) && 
      n.id !== node1Id
    ).slice(0, 10);
  }, [search2, node1Id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Compare Thinkers</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {/* Selection */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thinker 1</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={search1}
                  onChange={(e) => {
                    setSearch1(e.target.value);
                    setNode1Id('');
                  }}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              {search1 && filteredNodes1.length > 0 && (
                <div className="mt-2 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                  {filteredNodes1.map(node => (
                    <button
                      key={node.id}
                      onClick={() => {
                        setNode1Id(node.id);
                        setSearch1(node.name);
                      }}
                      className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-semibold">{node.name}</div>
                      <div className="text-sm text-gray-500">{node.period}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thinker 2</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={search2}
                  onChange={(e) => {
                    setSearch2(e.target.value);
                    setNode2Id('');
                  }}
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              {search2 && filteredNodes2.length > 0 && (
                <div className="mt-2 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                  {filteredNodes2.map(node => (
                    <button
                      key={node.id}
                      onClick={() => {
                        setNode2Id(node.id);
                        setSearch2(node.name);
                      }}
                      className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="font-semibold">{node.name}</div>
                      <div className="text-sm text-gray-500">{node.period}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Comparison */}
          {node1 && node2 && comparisonData && (
            <div className="space-y-6">
              {/* Basic Info Side by Side */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-blue-600">{node1.name}</h3>
                  <div>
                    <h4 className="font-semibold mb-2">Period</h4>
                    <p className="text-gray-600">{node1.period}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Summary</h4>
                    <p className="text-gray-600 text-sm">{node1.content}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-green-600">{node2.name}</h3>
                  <div>
                    <h4 className="font-semibold mb-2">Period</h4>
                    <p className="text-gray-600">{node2.period}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Summary</h4>
                    <p className="text-gray-600 text-sm">{node2.content}</p>
                  </div>
                </div>
              </div>

              {/* Shared Influences */}
              {comparisonData.sharedInfluences.length > 0 && (
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="text-blue-600" size={20} />
                    <h3 className="text-lg font-bold text-blue-900">Shared Influences</h3>
                    <span className="text-sm text-blue-700 bg-blue-100 px-2 py-1 rounded">
                      {comparisonData.sharedInfluences.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {comparisonData.sharedInfluences.map((influence, i) => (
                      <div key={i} className="bg-white p-3 rounded border border-blue-100">
                        <div className="font-semibold text-blue-800 mb-2">{influence.name}</div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="font-medium text-blue-700">{node1.name}:</span>
                            <p className="text-gray-700 mt-1">{influence.how1}</p>
                          </div>
                          <div>
                            <span className="font-medium text-green-700">{node2.name}:</span>
                            <p className="text-gray-700 mt-1">{influence.how2}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Divergences */}
              {(comparisonData.uniqueToNode1.length > 0 || comparisonData.uniqueToNode2.length > 0) && (
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center gap-2 mb-3">
                    <GitBranch className="text-purple-600" size={20} />
                    <h3 className="text-lg font-bold text-purple-900">Divergences</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {comparisonData.uniqueToNode1.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-2">
                          Unique to {node1.name} ({comparisonData.uniqueToNode1.length})
                        </h4>
                        <div className="space-y-2">
                          {comparisonData.uniqueToNode1.map((influence, i) => (
                            <div key={i} className="bg-white p-2 rounded border border-purple-100 text-sm">
                              <div className="font-medium text-purple-800">{influence.name}</div>
                              <div className="text-gray-600 text-xs mt-1">{influence.how}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {comparisonData.uniqueToNode2.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2">
                          Unique to {node2.name} ({comparisonData.uniqueToNode2.length})
                        </h4>
                        <div className="space-y-2">
                          {comparisonData.uniqueToNode2.map((influence, i) => (
                            <div key={i} className="bg-white p-2 rounded border border-purple-100 text-sm">
                              <div className="font-medium text-purple-800">{influence.name}</div>
                              <div className="text-gray-600 text-xs mt-1">{influence.how}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Similar Concepts */}
              {comparisonData.similarConcepts.length > 0 && (
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="text-yellow-600" size={20} />
                    <h3 className="text-lg font-bold text-yellow-900">Similar Concepts</h3>
                    <span className="text-sm text-yellow-700 bg-yellow-100 px-2 py-1 rounded">
                      {comparisonData.similarConcepts.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {comparisonData.similarConcepts.map((concept, i) => (
                      <span
                        key={i}
                        className="bg-white px-3 py-1 rounded-full border border-yellow-300 text-sm font-medium text-yellow-800"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Unique Concepts */}
              {(comparisonData.uniqueConcepts1.length > 0 || comparisonData.uniqueConcepts2.length > 0) && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Unique Concepts</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {comparisonData.uniqueConcepts1.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-2 text-sm">
                          {node1.name} only ({comparisonData.uniqueConcepts1.length})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {comparisonData.uniqueConcepts1.slice(0, 10).map((concept, i) => (
                            <span
                              key={i}
                              className="bg-white px-2 py-1 rounded border border-gray-300 text-xs text-gray-700"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {comparisonData.uniqueConcepts2.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2 text-sm">
                          {node2.name} only ({comparisonData.uniqueConcepts2.length})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {comparisonData.uniqueConcepts2.slice(0, 10).map((concept, i) => (
                            <span
                              key={i}
                              className="bg-white px-2 py-1 rounded border border-gray-300 text-xs text-gray-700"
                            >
                              {concept}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Works Comparison */}
              <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="text-indigo-600" size={20} />
                  <h3 className="text-lg font-bold text-indigo-900">Works Comparison</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-blue-700 mb-2">
                      {node1.name} ({node1.works?.length || 0} works)
                    </h4>
                    <div className="space-y-1 max-h-48 overflow-y-auto">
                      {(node1.works || []).map((work, i) => (
                        <div key={i} className="bg-white p-2 rounded border border-indigo-100 text-sm">
                          <div className="font-medium text-indigo-800">{work.title}</div>
                          {work.keyConcepts && work.keyConcepts.length > 0 && (
                            <div className="text-xs text-gray-600 mt-1">
                              {work.keyConcepts.slice(0, 3).join(', ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-700 mb-2">
                      {node2.name} ({node2.works?.length || 0} works)
                    </h4>
                    <div className="space-y-1 max-h-48 overflow-y-auto">
                      {(node2.works || []).map((work, i) => (
                        <div key={i} className="bg-white p-2 rounded border border-indigo-100 text-sm">
                          <div className="font-medium text-indigo-800">{work.title}</div>
                          {work.keyConcepts && work.keyConcepts.length > 0 && (
                            <div className="text-xs text-gray-600 mt-1">
                              {work.keyConcepts.slice(0, 3).join(', ')}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {comparisonData.similarWorks.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-indigo-200">
                    <h4 className="font-semibold text-indigo-800 mb-2 text-sm">
                      Works with Similar Themes ({comparisonData.similarWorks.length})
                    </h4>
                    <div className="space-y-2">
                      {comparisonData.similarWorks.slice(0, 5).map((pair, i) => (
                        <div key={i} className="bg-white p-2 rounded border border-indigo-100 text-xs">
                          <div className="font-medium text-indigo-700">
                            <span className="text-blue-600">{pair.work1}</span>
                            {' ↔ '}
                            <span className="text-green-600">{pair.work2}</span>
                          </div>
                          <div className="text-gray-600 mt-1">
                            Common themes: {pair.commonThemes.join(', ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComparisonView;

