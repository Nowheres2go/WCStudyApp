import React, { useMemo } from 'react';
import { nodes, links } from '../data/intellectualHistory';
import { BarChart3, BookOpen, Users, TrendingUp, Award, Lightbulb, Clock } from 'lucide-react';

const StatisticsDashboard = ({ isOpen, onClose, readWorks, notes }) => {
  const stats = useMemo(() => {
    const totalNodes = nodes.length;
    const totalLinks = links.length;
    const totalWorks = nodes.reduce((sum, node) => sum + (node.works?.length || 0), 0);
    const readWorksCount = readWorks.length;
    const nodesWithNotes = Object.keys(notes).length;
    
    // Parse read works to get node and work info
    const parseWorkString = (workString) => {
      const match = workString.match(/^(.+?):\s*(.+)$/);
      if (match) {
        return { author: match[1].trim(), title: match[2].trim() };
      }
      return { author: '', title: workString };
    };

    // Era distribution
    const eraCounts = {};
    const eraWorksCounts = {};
    const eraReadCounts = {};
    
    nodes.forEach(node => {
      if (node.era) {
        eraCounts[node.era] = (eraCounts[node.era] || 0) + 1;
        eraWorksCounts[node.era] = (eraWorksCounts[node.era] || 0) + (node.works?.length || 0);
        eraReadCounts[node.era] = eraReadCounts[node.era] || 0;
      }
      
      // Count read works by era
      if (node.works && node.era) {
        node.works.forEach(work => {
          const workKey = `${node.name}: ${work.title}`;
          if (readWorks.includes(workKey)) {
            eraReadCounts[node.era] = (eraReadCounts[node.era] || 0) + 1;
          }
        });
      }
    });

    // Reading progress by era
    const readingProgressByEra = Object.keys(eraCounts).map(era => ({
      era,
      total: eraWorksCounts[era] || 0,
      read: eraReadCounts[era] || 0,
      percentage: eraWorksCounts[era] > 0 
        ? ((eraReadCounts[era] || 0) / eraWorksCounts[era] * 100).toFixed(1)
        : 0
    })).sort((a, b) => {
      // Sort by era order
      const eraOrder = ['roots', 'classical', 'roman', 'medieval', 'renaissance', 'enlightenment', 'modern', 'contemporary'];
      return eraOrder.indexOf(a.era) - eraOrder.indexOf(b.era);
    });

    // Most influential nodes (most outgoing links)
    const influenceCounts = {};
    links.forEach(link => {
      const sourceId = typeof link.source === 'object' ? link.source.id : link.source;
      influenceCounts[sourceId] = (influenceCounts[sourceId] || 0) + 1;
    });
    const mostInfluential = Object.entries(influenceCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([id, count]) => ({
        node: nodes.find(n => n.id === id),
        count
      }))
      .filter(item => item.node);

    // Concept frequency (from works' keyConcepts)
    const conceptFrequency = {};
    nodes.forEach(node => {
      if (node.works) {
        node.works.forEach(work => {
          if (work.keyConcepts) {
            work.keyConcepts.forEach(concept => {
              conceptFrequency[concept] = (conceptFrequency[concept] || 0) + 1;
            });
          }
        });
      }
    });
    
    const mostCommonConcepts = Object.entries(conceptFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([concept, count]) => ({ concept, count }));

    // Reading progress
    const progressPercentage = totalWorks > 0 ? (readWorksCount / totalWorks * 100).toFixed(1) : 0;

    return {
      totalNodes,
      totalLinks,
      totalWorks,
      readWorksCount,
      nodesWithNotes,
      eraCounts,
      mostInfluential,
      progressPercentage,
      readingProgressByEra,
      mostCommonConcepts
    };
  }, [readWorks, notes]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Statistics Dashboard</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Users className="text-blue-600" size={20} />
                <h3 className="font-semibold text-blue-900">Thinkers</h3>
              </div>
              <p className="text-3xl font-bold text-blue-700">{stats.totalNodes}</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="text-green-600" size={20} />
                <h3 className="font-semibold text-green-900">Works</h3>
              </div>
              <p className="text-3xl font-bold text-green-700">{stats.totalWorks}</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="text-purple-600" size={20} />
                <h3 className="font-semibold text-purple-900">Read</h3>
              </div>
              <p className="text-3xl font-bold text-purple-700">{stats.readWorksCount}</p>
            </div>

            <div className="bg-yellow-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Award className="text-yellow-600" size={20} />
                <h3 className="font-semibold text-yellow-900">Notes</h3>
              </div>
              <p className="text-3xl font-bold text-yellow-700">{stats.nodesWithNotes}</p>
            </div>
          </div>

          {/* Reading Progress */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-3">Reading Progress</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all"
                  style={{ width: `${stats.progressPercentage}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">
                {stats.progressPercentage}%
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {stats.readWorksCount} of {stats.totalWorks} works read
            </p>
          </div>

          {/* Era Distribution */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-3">Era Distribution</h3>
            <div className="space-y-2">
              {Object.entries(stats.eraCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([era, count]) => (
                  <div key={era} className="flex items-center gap-3">
                    <div className="w-32 text-sm font-medium text-gray-700 capitalize">
                      {era}
                    </div>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${(count / stats.totalNodes) * 100}%` }}
                      />
                    </div>
                    <div className="w-12 text-sm text-gray-600 text-right">{count}</div>
                  </div>
                ))}
            </div>
          </div>

          {/* Reading Progress by Era */}
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="text-blue-600" size={20} />
              <h3 className="font-semibold text-blue-900">Reading Progress by Era</h3>
            </div>
            <div className="space-y-3">
              {stats.readingProgressByEra.map((eraData) => (
                <div key={eraData.era}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-blue-800 capitalize">
                      {eraData.era}
                    </span>
                    <span className="text-sm text-blue-600 font-semibold">
                      {eraData.read} / {eraData.total} ({eraData.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-4">
                    <div
                      className="bg-blue-600 h-4 rounded-full transition-all"
                      style={{ width: `${Math.min(eraData.percentage, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Concept Frequency */}
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="text-yellow-600" size={20} />
              <h3 className="font-semibold text-yellow-900">Most Common Concepts</h3>
            </div>
            <div className="space-y-2">
              {stats.mostCommonConcepts.map((item, index) => {
                const maxCount = stats.mostCommonConcepts[0]?.count || 1;
                const percentage = (item.count / maxCount) * 100;
                return (
                  <div key={index} className="bg-white p-2 rounded border border-yellow-100">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-yellow-800">{item.concept}</span>
                      <span className="text-xs text-yellow-600 font-semibold">{item.count} works</span>
                    </div>
                    <div className="w-full bg-yellow-100 rounded-full h-2">
                      <div
                        className="bg-yellow-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Most Influential Thinkers */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="text-gray-600" size={20} />
              <h3 className="font-semibold text-gray-800">Most Influential Thinkers</h3>
            </div>
            <div className="space-y-2">
              {stats.mostInfluential.map((item, index) => {
                const maxCount = stats.mostInfluential[0]?.count || 1;
                const percentage = (item.count / maxCount) * 100;
                return (
                  <div key={item.node.id} className="bg-white p-3 rounded border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-gray-500 font-semibold w-6">#{index + 1}</span>
                        <div>
                          <div className="font-semibold text-gray-800">{item.node.name}</div>
                          <div className="text-sm text-gray-500">{item.node.period}</div>
                        </div>
                      </div>
                      <div className="text-blue-600 font-semibold">{item.count} influences</div>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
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

export default StatisticsDashboard;

