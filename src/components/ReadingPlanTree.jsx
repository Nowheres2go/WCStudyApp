import React, { useState } from 'react';
import { BookOpen, ChevronRight, ChevronDown, CheckCircle2, Circle, X } from 'lucide-react';
import { readingPlans } from '../data/readingPlans';
import { nodes } from '../data/intellectualHistory';
import { getWorkKey } from '../utils/prerequisites';

const ReadingPlanTree = ({ planKey, readWorks = [], onClose }) => {
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedThinkers, setExpandedThinkers] = useState({});

  if (!planKey || !readingPlans[planKey]) return null;

  const plan = readingPlans[planKey];
  const targetNode = nodes.find(n => n.id === plan.targetThinker);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const toggleThinker = (thinkerId) => {
    setExpandedThinkers(prev => ({
      ...prev,
      [thinkerId]: !prev[thinkerId]
    }));
  };

  const isWorkRead = (thinkerName, workTitle) => {
    const workKey = getWorkKey(thinkerName, workTitle);
    return readWorks.includes(workKey);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 max-h-[90vh] overflow-y-auto">
      {onClose && (
        <button
          onClick={onClose}
          className="fixed top-4 right-4 bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700 z-10"
        >
          <X size={24} />
        </button>
      )}
      
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Reading Plan: Understanding {plan.targetThinkerName}
        </h2>
        <p className="text-gray-600 text-lg">{plan.description}</p>
        {targetNode && (
          <p className="text-sm text-gray-500 mt-1">{targetNode.period}</p>
        )}
      </div>

      {/* Reading Tips */}
      {plan.readingTips && plan.readingTips.length > 0 && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-6">
          <h3 className="font-bold text-lg text-gray-800 mb-2 flex items-center gap-2">
            <BookOpen size={20} />
            How to Use This Path
          </h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            {plan.readingTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Reading Tree */}
      <div className="space-y-4">
        {plan.sections.map((section, sectionIndex) => {
          const isExpanded = expandedSections[section.id];
          return (
            <div key={section.id} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-800">{section.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{section.goal}</p>
                </div>
                {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
              </button>

              {isExpanded && (
                <div className="p-4 space-y-4">
                  {section.thinkers.map((thinkerItem, thinkerIndex) => {
                    const thinkerNode = nodes.find(n => n.id === thinkerItem.thinkerId);
                    const isThinkerExpanded = expandedThinkers[thinkerItem.thinkerId];
                    const totalWorks = thinkerItem.works.length;
                    const readCount = thinkerItem.works.filter(w => 
                      isWorkRead(thinkerItem.thinkerName, w.title)
                    ).length;

                    return (
                      <div key={thinkerItem.thinkerId} className="border-l-4 border-green-500 pl-4">
                        <button
                          onClick={() => toggleThinker(thinkerItem.thinkerId)}
                          className="w-full text-left flex items-center justify-between mb-2"
                        >
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-lg text-gray-800">
                              {thinkerItem.thinkerName}
                            </h4>
                            {thinkerNode && (
                              <span className="text-xs bg-gray-200 px-2 py-1 rounded">
                                {thinkerNode.period}
                              </span>
                            )}
                            <span className={`text-xs px-2 py-1 rounded ${
                              readCount === totalWorks ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                            }`}>
                              {readCount}/{totalWorks} works read
                            </span>
                          </div>
                          {isThinkerExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>

                        <div className="mb-2">
                          <p className="text-sm text-gray-700 mb-2">
                            <span className="font-semibold">Connection to {plan.targetThinkerName}:</span>{' '}
                            {thinkerItem.connectionToTarget}
                          </p>
                          {thinkerItem.concepts && thinkerItem.concepts.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {thinkerItem.concepts.map((concept, i) => (
                                <span key={i} className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded">
                                  {concept}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {isThinkerExpanded && (
                          <div className="ml-4 space-y-3 mt-3">
                            {thinkerItem.works
                              .sort((a, b) => a.readingOrder - b.readingOrder)
                              .map((work, workIndex) => {
                                const workRead = isWorkRead(thinkerItem.thinkerName, work.title);
                                return (
                                  <div
                                    key={workIndex}
                                    className={`p-3 rounded border ${
                                      workRead ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'
                                    }`}
                                  >
                                    <div className="flex items-start gap-2">
                                      {workRead ? (
                                        <CheckCircle2 size={20} className="text-green-600 mt-1 flex-shrink-0" />
                                      ) : (
                                        <Circle size={20} className="text-gray-400 mt-1 flex-shrink-0" />
                                      )}
                                      <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                          <h5 className="font-semibold text-gray-800">{work.title}</h5>
                                          <span className="text-xs bg-gray-200 px-2 py-0.5 rounded">
                                            #{work.readingOrder}
                                          </span>
                                        </div>
                                        <div className="text-sm text-gray-600 mb-2">
                                          <p className="font-semibold">Key Concepts:</p>
                                          <p>{work.keyConcepts.join(', ')}</p>
                                        </div>
                                        <div className="text-sm text-indigo-700 bg-indigo-50 p-2 rounded">
                                          <p className="font-semibold">Connection to {plan.targetThinkerName}:</p>
                                          <p>{work.connectionToTarget}</p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Exercises */}
      {plan.exercises && plan.exercises.length > 0 && (
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
          <h3 className="font-bold text-lg text-gray-800 mb-3">Reading Exercises</h3>
          <div className="space-y-3">
            {plan.exercises.map((exercise, i) => {
              const section = plan.sections.find(s => s.id === exercise.afterSection);
              return (
                <div key={i} className="bg-white p-3 rounded border border-yellow-200">
                  <p className="font-semibold text-sm text-gray-700 mb-1">
                    After {section ? section.title : exercise.afterSection}:
                  </p>
                  <p className="text-gray-700">{exercise.task}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReadingPlanTree;

