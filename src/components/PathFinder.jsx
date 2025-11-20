import React, { useState, useMemo, useEffect } from 'react';
import { nodes, links } from '../data/intellectualHistory';
import { X, Search, ArrowRight, Zap, Clock, TrendingUp } from 'lucide-react';

const PathFinder = ({ isOpen, onClose, onHighlightPath }) => {
  const [sourceId, setSourceId] = useState('');
  const [targetId, setTargetId] = useState('');
  const [path, setPath] = useState([]);
  const [searchSource, setSearchSource] = useState('');
  const [searchTarget, setSearchTarget] = useState('');
  const [pathType, setPathType] = useState('shortest'); // 'shortest', 'influential', 'chronological'
  const [relationshipTypes, setRelationshipTypes] = useState({});

  // Build adjacency list with relationship types
  const adjacencyList = useMemo(() => {
    const adj = {};
    const relTypes = {};
    
    nodes.forEach(node => {
      adj[node.id] = [];
    });
    
    links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      const targetId = typeof link.target === 'object' ? link.target.id : link.target;
      if (adj[sourceId] && adj[targetId]) {
        adj[sourceId].push(targetId);
        adj[targetId].push(sourceId); // Bidirectional
        
        // Store relationship type
        const key = `${sourceId}-${targetId}`;
        const reverseKey = `${targetId}-${sourceId}`;
        relTypes[key] = link.type || link.relationship || 'influences';
        relTypes[reverseKey] = link.type || link.relationship || 'influenced_by';
      }
    });
    
    return { adj, relTypes };
  }, []);

  // Get relationship type between two nodes
  const getRelationshipType = (fromId, toId) => {
    const key = `${fromId}-${toId}`;
    return adjacencyList.relTypes[key] || 'connected';
  };

  // Get node influence score (number of outgoing links)
  const getInfluenceScore = useMemo(() => {
    const scores = {};
    links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      scores[sourceId] = (scores[sourceId] || 0) + 1;
    });
    return (nodeId) => scores[nodeId] || 0;
  }, []);

  // Extract year from period for chronological sorting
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

  // Find path based on selected path type
  const findPath = () => {
    if (!sourceId || !targetId) return;
    if (sourceId === targetId) {
      setPath([sourceId]);
      setRelationshipTypes({});
      if (onHighlightPath) onHighlightPath([sourceId]);
      return;
    }

    let foundPath = [];
    const relTypes = {};

    if (pathType === 'shortest') {
      // BFS for shortest path
      const queue = [[sourceId]];
      const visited = new Set([sourceId]);

      while (queue.length > 0) {
        const currentPath = queue.shift();
        const currentNode = currentPath[currentPath.length - 1];

        if (currentNode === targetId) {
          foundPath = currentPath;
          break;
        }

        const neighbors = adjacencyList.adj[currentNode] || [];
        for (const neighbor of neighbors) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push([...currentPath, neighbor]);
          }
        }
      }
    } else if (pathType === 'influential') {
      // Dijkstra-like: prefer nodes with higher influence scores
      const queue = [[sourceId, 0]]; // [path, negative_influence_sum]
      const visited = new Set([sourceId]);
      const bestPaths = { [sourceId]: [sourceId] };

      while (queue.length > 0) {
        queue.sort((a, b) => a[1] - b[1]); // Sort by influence (lower is better)
        const [currentPath, currentScore] = queue.shift();
        const currentNode = currentPath[currentPath.length - 1];

        if (currentNode === targetId) {
          foundPath = currentPath;
          break;
        }

        const neighbors = adjacencyList.adj[currentNode] || [];
        for (const neighbor of neighbors) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            const neighborScore = currentScore - getInfluenceScore(neighbor);
            const newPath = [...currentPath, neighbor];
            bestPaths[neighbor] = newPath;
            queue.push([newPath, neighborScore]);
          }
        }
      }
    } else if (pathType === 'chronological') {
      // BFS but prefer nodes that are chronologically between source and target
      const sourceNode = nodes.find(n => n.id === sourceId);
      const targetNode = nodes.find(n => n.id === targetId);
      const sourceYear = extractYear(sourceNode?.period || '');
      const targetYear = extractYear(targetNode?.period || '');

      const queue = [[sourceId]];
      const visited = new Set([sourceId]);

      while (queue.length > 0) {
        // Sort queue by chronological proximity to target
        queue.sort((a, b) => {
          const aNode = nodes.find(n => n.id === a[a.length - 1]);
          const bNode = nodes.find(n => n.id === b[b.length - 1]);
          const aYear = extractYear(aNode?.period || '');
          const bYear = extractYear(bNode?.period || '');
          const aDist = Math.abs(aYear - targetYear);
          const bDist = Math.abs(bYear - targetYear);
          return aDist - bDist;
        });

        const currentPath = queue.shift();
        const currentNode = currentPath[currentPath.length - 1];

        if (currentNode === targetId) {
          foundPath = currentPath;
          break;
        }

        const neighbors = adjacencyList.adj[currentNode] || [];
        for (const neighbor of neighbors) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push([...currentPath, neighbor]);
          }
        }
      }
    }

    // Extract relationship types for the path
    if (foundPath.length > 1) {
      for (let i = 0; i < foundPath.length - 1; i++) {
        const fromId = foundPath[i];
        const toId = foundPath[i + 1];
        const relType = getRelationshipType(fromId, toId);
        relTypes[`${fromId}-${toId}`] = relType;
      }
    }

    setPath(foundPath);
    setRelationshipTypes(relTypes);
    
    // Highlight path on graph
    if (onHighlightPath && foundPath.length > 0) {
      onHighlightPath(foundPath);
    }
  };

  // Clear highlight when modal closes
  useEffect(() => {
    if (!isOpen && onHighlightPath) {
      onHighlightPath([]);
      setPath([]);
      setRelationshipTypes({});
    }
  }, [isOpen, onHighlightPath]);

  const filteredSourceNodes = useMemo(() => {
    if (!searchSource) return [];
    const search = searchSource.toLowerCase();
    return nodes.filter(n => 
      n.name.toLowerCase().includes(search) && 
      n.id !== targetId
    ).slice(0, 10);
  }, [searchSource, targetId]);

  const filteredTargetNodes = useMemo(() => {
    if (!searchTarget) return [];
    const search = searchTarget.toLowerCase();
    return nodes.filter(n => 
      n.name.toLowerCase().includes(search) && 
      n.id !== sourceId
    ).slice(0, 10);
  }, [searchTarget, sourceId]);

  const getNodeById = (id) => nodes.find(n => n.id === id);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Path Finder</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Source Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From (Source)
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchSource}
                onChange={(e) => {
                  setSearchSource(e.target.value);
                  setSourceId('');
                }}
                placeholder="Search for a thinker..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {searchSource && filteredSourceNodes.length > 0 && (
              <div className="mt-2 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                {filteredSourceNodes.map(node => (
                  <button
                    key={node.id}
                    onClick={() => {
                      setSourceId(node.id);
                      setSearchSource(node.name);
                    }}
                    className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="font-semibold">{node.name}</div>
                    <div className="text-sm text-gray-500">{node.period}</div>
                  </button>
                ))}
              </div>
            )}
            {sourceId && (
              <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                <div className="font-semibold text-blue-900">{getNodeById(sourceId)?.name}</div>
              </div>
            )}
          </div>

          {/* Target Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To (Target)
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchTarget}
                onChange={(e) => {
                  setSearchTarget(e.target.value);
                  setTargetId('');
                }}
                placeholder="Search for a thinker..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {searchTarget && filteredTargetNodes.length > 0 && (
              <div className="mt-2 border border-gray-200 rounded-lg max-h-48 overflow-y-auto">
                {filteredTargetNodes.map(node => (
                  <button
                    key={node.id}
                    onClick={() => {
                      setTargetId(node.id);
                      setSearchTarget(node.name);
                    }}
                    className="w-full text-left p-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="font-semibold">{node.name}</div>
                    <div className="text-sm text-gray-500">{node.period}</div>
                  </button>
                ))}
              </div>
            )}
            {targetId && (
              <div className="mt-2 p-3 bg-green-50 rounded-lg">
                <div className="font-semibold text-green-900">{getNodeById(targetId)?.name}</div>
              </div>
            )}
          </div>

          {/* Path Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Path Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setPathType('shortest')}
                className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                  pathType === 'shortest'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Zap size={18} />
                <span className="text-sm font-medium">Shortest</span>
              </button>
              <button
                onClick={() => setPathType('influential')}
                className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                  pathType === 'influential'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <TrendingUp size={18} />
                <span className="text-sm font-medium">Influential</span>
              </button>
              <button
                onClick={() => setPathType('chronological')}
                className={`p-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                  pathType === 'chronological'
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Clock size={18} />
                <span className="text-sm font-medium">Chronological</span>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {pathType === 'shortest' && 'Finds the path with the fewest steps'}
              {pathType === 'influential' && 'Prefers paths through highly influential thinkers'}
              {pathType === 'chronological' && 'Prefers paths that follow chronological order'}
            </p>
          </div>

          {/* Find Path Button */}
          <button
            onClick={findPath}
            disabled={!sourceId || !targetId}
            className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Find Path
          </button>

          {/* Path Display */}
          {path.length > 0 && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">
                Path Found ({path.length} steps):
              </h3>
              <div className="space-y-2">
                {path.map((nodeId, index) => {
                  const node = getNodeById(nodeId);
                  const prevNodeId = index > 0 ? path[index - 1] : null;
                  const relType = prevNodeId ? relationshipTypes[`${prevNodeId}-${nodeId}`] : null;
                  
                  return (
                    <div key={nodeId} className="flex items-center gap-2">
                      {index > 0 && (
                        <div className="flex flex-col items-center gap-1">
                          <ArrowRight className="text-blue-600" size={20} />
                          {relType && (
                            <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded border border-gray-200">
                              {relType === 'influences' && '→ influences'}
                              {relType === 'influenced_by' && '← influenced by'}
                              {relType === 'school_member' && 'member of'}
                              {relType === 'movement_member' && 'member of'}
                              {relType === 'connected' && '→'}
                            </span>
                          )}
                        </div>
                      )}
                      <div className={`flex-1 p-3 bg-white rounded border-2 transition-all ${
                        index === 0 ? 'border-blue-500 bg-blue-50' :
                        index === path.length - 1 ? 'border-green-500 bg-green-50' :
                        'border-gray-200 hover:border-blue-300'
                      }`}>
                        <div className="font-semibold">{node?.name || nodeId}</div>
                        {node?.period && (
                          <div className="text-sm text-gray-500">{node.period}</div>
                        )}
                        {index > 0 && prevNodeId && (
                          <div className="text-xs text-gray-400 mt-1">
                            {getInfluenceScore(nodeId)} influences
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-blue-50 rounded border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> The path is highlighted on the graph. Click on any node in the path to see more details.
                </p>
              </div>
            </div>
          )}

          {path.length === 0 && sourceId && targetId && (
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-yellow-800">
              No path found between these thinkers.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PathFinder;

