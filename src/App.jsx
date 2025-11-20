import React, { useState, useEffect, useRef } from 'react';
import IntellectualHistoryGraph from './components/IntellectualHistoryGraph';
import NodeDetailModal from './components/NodeDetailModal';
import DictionaryModal from './components/DictionaryModal';
import ConceptDictionaryModal from './components/ConceptDictionaryModal';
import ReadingPlanSelector from './components/ReadingPlanSelector';
import ReadingPlanTree from './components/ReadingPlanTree';
import ColorLegend from './components/ColorLegend';
import GraphMinimap from './components/GraphMinimap';
import GraphFilters from './components/GraphFilters';
import PathFinder from './components/PathFinder';
import StatisticsDashboard from './components/StatisticsDashboard';
import TimelineView from './components/TimelineView';
import ComparisonView from './components/ComparisonView';
import BookmarksPanel, { BookmarkButton } from './components/BookmarksPanel';
import ExportImport from './components/ExportImport';
import AdvancedSearch from './components/AdvancedSearch';
import { nodes } from './data/intellectualHistory';
import { Search, BookOpen, Info, BookMarked, Lightbulb, Network, BarChart3, Clock, GitCompare, Star, Download, Moon, Sun } from 'lucide-react';

function App() {
  const [selectedNode, setSelectedNode] = useState(null);
  const [notes, setNotes] = useState({});
  const [readWorks, setReadWorks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredNodes, setFilteredNodes] = useState([]);
  const [showDictionary, setShowDictionary] = useState(false);
  const [showConceptDictionary, setShowConceptDictionary] = useState(false);
  const [selectedReadingPlan, setSelectedReadingPlan] = useState(null);
  const [graphFilters, setGraphFilters] = useState(null);
  const [showPathFinder, setShowPathFinder] = useState(false);
  const [showStatistics, setShowStatistics] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [highlightedPath, setHighlightedPath] = useState([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [showExportImport, setShowExportImport] = useState(false);
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const graphRef = useRef(null);

  // Load notes, read works, bookmarks, and dark mode from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem('intellectualHistoryNotes');
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (e) {
        console.error('Error loading notes:', e);
      }
    }
    
    const savedReadWorks = localStorage.getItem('intellectualHistoryReadWorks');
    if (savedReadWorks) {
      try {
        setReadWorks(JSON.parse(savedReadWorks));
      } catch (e) {
        console.error('Error loading read works:', e);
      }
    }

    const savedBookmarks = localStorage.getItem('intellectualHistoryBookmarks');
    if (savedBookmarks) {
      try {
        setBookmarks(JSON.parse(savedBookmarks));
      } catch (e) {
        console.error('Error loading bookmarks:', e);
      }
    }

    const savedDarkMode = localStorage.getItem('intellectualHistoryDarkMode');
    if (savedDarkMode === 'true') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('intellectualHistoryNotes', JSON.stringify(notes));
  }, [notes]);

  // Save read works to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('intellectualHistoryReadWorks', JSON.stringify(readWorks));
  }, [readWorks]);

  // Save bookmarks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('intellectualHistoryBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('intellectualHistoryDarkMode', newDarkMode.toString());
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const toggleBookmark = (nodeId) => {
    setBookmarks(prev => 
      prev.includes(nodeId) 
        ? prev.filter(id => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  // Filter nodes based on search
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredNodes([]);
    } else {
      const filtered = nodes.filter(node =>
        node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.works.some(work => work.title.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredNodes(filtered);
    }
  }, [searchTerm]);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const handleSaveNote = (nodeId, noteText) => {
    setNotes(prev => ({
      ...prev,
      [nodeId]: noteText
    }));
  };

  const handleToggleWorkRead = (workKey) => {
    setReadWorks(prev => {
      if (prev.includes(workKey)) {
        return prev.filter(key => key !== workKey);
      } else {
        return [...prev, workKey];
      }
    });
  };

  const handleCloseModal = () => {
    setSelectedNode(null);
  };

  const handleNavigateToNode = (targetNode) => {
    setSelectedNode(targetNode);
    // Scroll to top of modal if needed
  };

  const handleSearchSelect = (node) => {
    setSelectedNode(node);
    setSearchTerm('');
    setFilteredNodes([]);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${darkMode ? 'from-gray-900 to-gray-800' : 'from-gray-100 to-gray-200'}`}>
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Interactive Intellectual History Map
              </h1>
              <p className="text-gray-600 text-lg">
                Explore the connections between thinkers, movements, and ideas throughout Western intellectual history
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <ReadingPlanSelector onSelectPlan={setSelectedReadingPlan} />
              <button
                onClick={() => setShowDictionary(true)}
                className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <BookMarked size={18} />
                Dictionary
              </button>
              <button
                onClick={() => setShowConceptDictionary(true)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <Lightbulb size={18} />
                Concepts
              </button>
              <button
                onClick={() => setShowPathFinder(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <Network size={18} />
                Path Finder
              </button>
              <button
                onClick={() => setShowStatistics(true)}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <BarChart3 size={18} />
                Stats
              </button>
              <button
                onClick={() => setShowTimeline(true)}
                className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <Clock size={18} />
                Timeline
              </button>
              <button
                onClick={() => setShowComparison(true)}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <GitCompare size={18} />
                Compare
              </button>
              <button
                onClick={() => setShowBookmarks(!showBookmarks)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm ${
                  showBookmarks 
                    ? 'bg-yellow-600 hover:bg-yellow-700 text-white' 
                    : 'bg-gray-600 hover:bg-gray-700 text-white'
                }`}
              >
                <Star size={18} />
                Bookmarks
              </button>
              <button
                onClick={() => setShowAdvancedSearch(true)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <Search size={18} />
                Advanced Search
              </button>
              <button
                onClick={() => setShowExportImport(true)}
                className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                <Download size={18} />
                Export/Import
              </button>
              <button
                onClick={toggleDarkMode}
                className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl text-sm"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for thinkers, movements, or works..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
            {filteredNodes.length > 0 && (
              <div className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-xl max-h-96 overflow-y-auto">
                {filteredNodes.map(node => (
                  <button
                    key={node.id}
                    onClick={() => handleSearchSelect(node)}
                    className="w-full text-left p-4 hover:bg-blue-50 border-b border-gray-200 last:border-b-0 transition-colors"
                  >
                    <div className="font-semibold text-gray-800">{node.name}</div>
                    <div className="text-sm text-gray-500">{node.period}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Info Panel */}
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-lg mb-6 flex items-start gap-3">
          <Info className="text-blue-600 mt-1 flex-shrink-0" size={20} />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">How to use:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Click on any node in the graph to view detailed information</li>
              <li>Explore influences and works for each thinker or movement</li>
              <li>Add and save personal notes (stored locally in your browser)</li>
              <li>Use the search bar to quickly find specific figures or works</li>
              <li>Nodes with notes are marked with a yellow indicator</li>
            </ul>
          </div>
        </div>

        {/* Graph Container */}
        <div className="bg-white rounded-xl shadow-2xl p-4 mb-6 border border-gray-100">
          <div className="h-[1800px] w-full rounded-lg overflow-hidden">
            <IntellectualHistoryGraph
              ref={graphRef}
              onNodeClick={handleNodeClick}
              selectedNodeId={selectedNode?.id}
              notes={notes}
              filters={graphFilters}
              highlightedPath={highlightedPath}
            />
          </div>
        </div>

        {/* Quick Access Panel */}
        <div className="bg-white rounded-lg shadow-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen size={24} />
            Quick Access
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {nodes.slice(0, 12).map(node => (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                className={`p-3 rounded-lg text-sm font-medium text-white transition-all hover:scale-105 shadow-md ${
                  notes[node.id] ? 'ring-2 ring-yellow-400' : ''
                }`}
                style={{ backgroundColor: node.color || '#666' }}
              >
                {node.name}
                {notes[node.id] && <span className="ml-1">📝</span>}
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Node Detail Modal */}
      {selectedNode && (
        <NodeDetailModal
          node={selectedNode}
          onClose={handleCloseModal}
          onSaveNote={handleSaveNote}
          notes={notes}
          readWorks={readWorks}
          onToggleWorkRead={handleToggleWorkRead}
          onNavigateToNode={handleNavigateToNode}
        />
      )}

      {/* Dictionary Modal */}
      {showDictionary && (
        <DictionaryModal
          onClose={() => setShowDictionary(false)}
          onNavigateToNode={(node) => {
            setShowDictionary(false);
            setSelectedNode(node);
          }}
        />
      )}

      {/* Concept Dictionary Modal */}
      {showConceptDictionary && (
        <ConceptDictionaryModal
          onClose={() => setShowConceptDictionary(false)}
          onNavigateToNode={(node) => {
            setShowConceptDictionary(false);
            setSelectedNode(node);
          }}
        />
      )}

      {/* Color Legend */}
      <ColorLegend />

      {/* Graph Minimap */}
      <GraphMinimap 
        graphRef={graphRef} 
        selectedNodeId={selectedNode?.id}
        onNodeClick={(node) => {
          setSelectedNode(node);
        }}
      />

      {/* Graph Filters */}
      <GraphFilters 
        onFilterChange={setGraphFilters}
        nodes={nodes}
      />

      {/* Reading Plan Modal */}
      {selectedReadingPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl m-4">
            <ReadingPlanTree 
              planKey={selectedReadingPlan} 
              readWorks={readWorks}
              onClose={() => setSelectedReadingPlan(null)}
            />
          </div>
        </div>
      )}

      {/* Path Finder */}
      <PathFinder 
        isOpen={showPathFinder} 
        onClose={() => setShowPathFinder(false)}
        onHighlightPath={setHighlightedPath}
      />

      {/* Statistics Dashboard */}
      <StatisticsDashboard 
        isOpen={showStatistics} 
        onClose={() => setShowStatistics(false)}
        readWorks={readWorks}
        notes={notes}
      />

      {/* Timeline View */}
      <TimelineView 
        isOpen={showTimeline} 
        onClose={() => setShowTimeline(false)}
        onNodeClick={handleNodeClick}
      />

      {/* Comparison View */}
      <ComparisonView 
        isOpen={showComparison} 
        onClose={() => setShowComparison(false)}
      />

      {/* Advanced Search */}
      <AdvancedSearch 
        isOpen={showAdvancedSearch} 
        onClose={() => setShowAdvancedSearch(false)}
        onNavigateToNode={handleNodeClick}
      />

      {/* Bookmarks Panel */}
      <BookmarksPanel 
        isOpen={showBookmarks} 
        onClose={() => setShowBookmarks(false)}
        onNodeClick={handleNodeClick}
        bookmarks={bookmarks}
      />

      {/* Export/Import */}
      <ExportImport 
        isOpen={showExportImport} 
        onClose={() => setShowExportImport(false)}
        notes={notes}
        readWorks={readWorks}
        bookmarks={bookmarks}
      />
    </div>
  );
}

export default App;
