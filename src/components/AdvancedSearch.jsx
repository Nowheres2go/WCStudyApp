import React, { useState, useMemo } from 'react';
import { nodes } from '../data/intellectualHistory';
import { eraColors } from '../data/intellectualHistory';
import { getAllConcepts } from '../data/conceptDictionary';
import { X, Search, Filter, BookOpen, Users, School, TrendingUp } from 'lucide-react';

const AdvancedSearch = ({ isOpen, onClose, onNavigateToNode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEras, setSelectedEras] = useState(new Set(Object.keys(eraColors)));
  const [selectedTypes, setSelectedTypes] = useState(new Set(['thinker', 'school', 'movement']));
  const [selectedSchools, setSelectedSchools] = useState(new Set());
  const [selectedMovements, setSelectedMovements] = useState(new Set());
  const [selectedConcepts, setSelectedConcepts] = useState(new Set());

  // Get all schools and movements for filtering
  const allSchools = useMemo(() => 
    nodes.filter(n => n.isSchool).map(n => ({ id: n.id, name: n.name })), 
    []
  );
  const allMovements = useMemo(() => 
    nodes.filter(n => n.isMovement).map(n => ({ id: n.id, name: n.name })), 
    []
  );
  const allConcepts = useMemo(() => getAllConcepts(), []);

  // Filter nodes based on all criteria
  const filteredNodes = useMemo(() => {
    return nodes.filter(node => {
      // Text search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesName = node.name.toLowerCase().includes(query);
        const matchesContent = node.content?.toLowerCase().includes(query);
        const matchesPeriod = node.period?.toLowerCase().includes(query);
        const matchesWorks = node.works?.some(w => 
          w.title.toLowerCase().includes(query) || 
          w.summary?.toLowerCase().includes(query)
        );
        
        if (!matchesName && !matchesContent && !matchesPeriod && !matchesWorks) {
          return false;
        }
      }

      // Era filter
      if (node.era && !selectedEras.has(node.era)) {
        return false;
      }

      // Type filter
      if (node.isSchool && !selectedTypes.has('school')) {
        return false;
      }
      if (node.isMovement && !selectedTypes.has('movement')) {
        return false;
      }
      if (!node.isSchool && !node.isMovement && !selectedTypes.has('thinker')) {
        return false;
      }

      // School filter
      if (selectedSchools.size > 0 && node.school) {
        const schoolId = typeof node.school === 'string' ? node.school : node.school.id;
        if (!selectedSchools.has(schoolId)) {
          return false;
        }
      }

      // Movement filter
      if (selectedMovements.size > 0 && node.movement) {
        const movementId = typeof node.movement === 'string' ? node.movement : node.movement.id;
        if (!selectedMovements.has(movementId)) {
          return false;
        }
      }

      // Concept filter
      if (selectedConcepts.size > 0) {
        const nodeConcepts = new Set();
        if (node.works) {
          node.works.forEach(work => {
            if (work.keyConcepts) {
              work.keyConcepts.forEach(concept => {
                nodeConcepts.add(concept.toLowerCase());
              });
            }
          });
        }
        
        const hasSelectedConcept = Array.from(selectedConcepts).some(selectedConcept => 
          nodeConcepts.has(selectedConcept.toLowerCase())
        );
        
        if (!hasSelectedConcept) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, selectedEras, selectedTypes, selectedSchools, selectedMovements, selectedConcepts]);

  const handleEraToggle = (era) => {
    const newSelected = new Set(selectedEras);
    if (newSelected.has(era)) {
      newSelected.delete(era);
    } else {
      newSelected.add(era);
    }
    setSelectedEras(newSelected);
  };

  const handleTypeToggle = (type) => {
    const newSelected = new Set(selectedTypes);
    if (newSelected.has(type)) {
      newSelected.delete(type);
    } else {
      newSelected.add(type);
    }
    setSelectedTypes(newSelected);
  };

  const handleSchoolToggle = (schoolId) => {
    const newSelected = new Set(selectedSchools);
    if (newSelected.has(schoolId)) {
      newSelected.delete(schoolId);
    } else {
      newSelected.add(schoolId);
    }
    setSelectedSchools(newSelected);
  };

  const handleMovementToggle = (movementId) => {
    const newSelected = new Set(selectedMovements);
    if (newSelected.has(movementId)) {
      newSelected.delete(movementId);
    } else {
      newSelected.add(movementId);
    }
    setSelectedMovements(newSelected);
  };

  const handleConceptToggle = (concept) => {
    const newSelected = new Set(selectedConcepts);
    if (newSelected.has(concept)) {
      newSelected.delete(concept);
    } else {
      newSelected.add(concept);
    }
    setSelectedConcepts(newSelected);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedEras(new Set(Object.keys(eraColors)));
    setSelectedTypes(new Set(['thinker', 'school', 'movement']));
    setSelectedSchools(new Set());
    setSelectedMovements(new Set());
    setSelectedConcepts(new Set());
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <Search size={24} />
            <h2 className="text-2xl font-bold">Advanced Search</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 rounded p-2 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Filters Sidebar */}
          <div className="w-80 border-r border-gray-200 overflow-y-auto p-4 bg-gray-50">
            <div className="space-y-6">
              {/* Search Query */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Search Query
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search names, works, concepts..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Era Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Eras
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {Object.keys(eraColors).map(era => (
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
                      />
                      <span className="text-sm text-gray-700 capitalize">
                        {era.replace(/_/g, ' ')}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Types
                </label>
                <div className="space-y-2">
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.has('thinker')}
                      onChange={() => handleTypeToggle('thinker')}
                      className="mr-2"
                    />
                    <Users size={16} className="mr-2 text-gray-600" />
                    <span className="text-sm text-gray-700">Thinkers</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.has('school')}
                      onChange={() => handleTypeToggle('school')}
                      className="mr-2"
                    />
                    <School size={16} className="mr-2 text-gray-600" />
                    <span className="text-sm text-gray-700">Schools</span>
                  </label>
                  <label className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedTypes.has('movement')}
                      onChange={() => handleTypeToggle('movement')}
                      className="mr-2"
                    />
                    <TrendingUp size={16} className="mr-2 text-gray-600" />
                    <span className="text-sm text-gray-700">Movements</span>
                  </label>
                </div>
              </div>

              {/* School Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Schools
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {allSchools.map(school => (
                    <label key={school.id} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSchools.has(school.id)}
                        onChange={() => handleSchoolToggle(school.id)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">{school.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Movement Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Movements
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {allMovements.map(movement => (
                    <label key={movement.id} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedMovements.has(movement.id)}
                        onChange={() => handleMovementToggle(movement.id)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">{movement.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Concept Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Concepts
                </label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {allConcepts.slice(0, 30).map(concept => (
                    <label key={concept} className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedConcepts.has(concept)}
                        onChange={() => handleConceptToggle(concept)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">{concept}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              <button
                onClick={resetFilters}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded font-semibold text-sm transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Found <span className="font-semibold text-blue-600">{filteredNodes.length}</span> results
              </p>
            </div>
            <div className="space-y-3">
              {filteredNodes.map(node => (
                <button
                  key={node.id}
                  onClick={() => {
                    if (onNavigateToNode) {
                      onNavigateToNode(node);
                      onClose();
                    }
                  }}
                  className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg text-gray-800">{node.name}</h3>
                        {node.isSchool && (
                          <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                            School
                          </span>
                        )}
                        {node.isMovement && (
                          <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                            Movement
                          </span>
                        )}
                        {node.era && (
                          <span
                            className="text-xs px-2 py-1 rounded text-white"
                            style={{ backgroundColor: eraColors[node.era] }}
                          >
                            {node.era}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{node.period}</p>
                      <p className="text-sm text-gray-700 line-clamp-2">{node.content}</p>
                      {node.works && node.works.length > 0 && (
                        <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                          <BookOpen size={14} />
                          <span>{node.works.length} works</span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
              {filteredNodes.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Search size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-semibold">No results found</p>
                  <p className="text-sm">Try adjusting your filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedSearch;

