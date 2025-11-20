import React, { useState, useEffect } from 'react';
import { X, BookOpen, Users, ArrowRight, Save, FileText, Lock, CheckCircle2, ExternalLink, Clock } from 'lucide-react';
import { isWorkUnlocked, getMissingPrerequisites, getWorkKey, parseWorkString } from '../utils/prerequisites';
import { nodes } from '../data/intellectualHistory';
import { findTermsInText, getAllTerms } from '../data/philosophicalDictionary';
import { conceptDictionary, extractConceptName, getAllConcepts } from '../data/conceptDictionary';
import { getPortraitUrl, getPortraitPlaceholder, getEnhancedPortraitUrl } from '../utils/portraits';
import { getSecondarySources } from '../data/secondarySources';
import TermModal from './TermModal';
import ConceptModal from './ConceptModal';
import { Book } from 'lucide-react';

const NodeDetailModal = ({ node, onClose, onSaveNote, notes, readWorks, onToggleWorkRead, onNavigateToNode }) => {
  const [noteText, setNoteText] = useState('');
  const [expandedWorks, setExpandedWorks] = useState({});
  const [selectedTerm, setSelectedTerm] = useState(null);
  const [selectedConcept, setSelectedConcept] = useState(null);
  const [portraitError, setPortraitError] = useState(false);
  const [showLockedBlurb, setShowLockedBlurb] = useState({});
  
  // Get portrait URL (only for individual thinkers, not schools/movements)
  // Try enhanced URL first, fallback to regular, then placeholder
  const portraitUrl = !node.isSchool && !node.isMovement 
    ? (getEnhancedPortraitUrl(node.name, node.id) || getPortraitUrl(node.name, node.id))
    : null;
  const placeholderUrl = !node.isSchool && !node.isMovement 
    ? getPortraitPlaceholder(node.name) 
    : null;

  useEffect(() => {
    if (node && notes[node.id]) {
      setNoteText(notes[node.id]);
    } else {
      setNoteText('');
    }
  }, [node, notes]);

  // Helper function to render a concept string (e.g., "Theory of Forms: eternal, unchanging Ideas...")
  // Makes the concept name clickable if it exists in the concept dictionary
  const renderConcept = (conceptString) => {
    if (!conceptString) return null;
    
    const conceptName = extractConceptName(conceptString);
    const hasConcept = conceptDictionary[conceptName];
    
    if (!hasConcept) {
      // If concept not in dictionary, just return the string
      return <span>{conceptString}</span>;
    }
    
    // If concept has a colon, split it
    if (conceptString.includes(':')) {
      const [name, description] = conceptString.split(':');
      return (
        <span>
          <button
            onClick={() => setSelectedConcept(conceptName)}
            className="text-indigo-600 hover:text-indigo-800 hover:underline font-semibold underline decoration-dotted"
            title={`Click to see detailed explanation of "${conceptName}"`}
          >
            {name.trim()}
          </button>
          :{description}
        </span>
      );
    } else {
      // Just the concept name
      return (
        <button
          onClick={() => setSelectedConcept(conceptName)}
          className="text-indigo-600 hover:text-indigo-800 hover:underline font-semibold underline decoration-dotted"
          title={`Click to see detailed explanation of "${conceptName}"`}
        >
          {conceptString}
        </button>
      );
    }
  };

  // Helper function to render text with clickable terms
  const renderTextWithTerms = (text) => {
    if (!text) return null;
    
    const terms = getAllTerms();
    const parts = [];
    let lastIndex = 0;
    let textLower = text.toLowerCase();
    
    // Find all term matches
    const matches = [];
    terms.forEach(term => {
      const regex = new RegExp(`\\b${term}\\b`, 'gi');
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push({
          term,
          index: match.index,
          length: match[0].length
        });
      }
    });
    
    // Sort matches by index
    matches.sort((a, b) => a.index - b.index);
    
    // Remove overlapping matches (keep first)
    const nonOverlapping = [];
    matches.forEach(match => {
      if (nonOverlapping.length === 0 || 
          match.index >= nonOverlapping[nonOverlapping.length - 1].index + 
          nonOverlapping[nonOverlapping.length - 1].length) {
        nonOverlapping.push(match);
      }
    });
    
    // Build parts array
    nonOverlapping.forEach(match => {
      // Add text before match
      if (match.index > lastIndex) {
        parts.push({
          type: 'text',
          content: text.substring(lastIndex, match.index)
        });
      }
      
      // Add clickable term
      parts.push({
        type: 'term',
        term: match.term,
        content: text.substring(match.index, match.index + match.length)
      });
      
      lastIndex = match.index + match.length;
    });
    
    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({
        type: 'text',
        content: text.substring(lastIndex)
      });
    }
    
    // If no matches, return original text
    if (parts.length === 0) {
      return <span>{text}</span>;
    }
    
    return (
      <span>
        {parts.map((part, i) => {
          if (part.type === 'text') {
            return <span key={i}>{part.content}</span>;
          } else {
            return (
              <button
                key={i}
                onClick={() => setSelectedTerm(part.term)}
                className="text-blue-600 hover:text-blue-800 hover:underline font-semibold underline decoration-dotted"
                title={`Click to see definition of "${part.term}"`}
              >
                {part.content}
              </button>
            );
          }
        })}
      </span>
    );
  };

  if (!node) return null;

  const handleSaveNote = () => {
    onSaveNote(node.id, noteText);
  };

  const toggleWork = (workIndex) => {
    setExpandedWorks(prev => ({
      ...prev,
      [workIndex]: !prev[workIndex]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-lg z-10">
          <div className="flex justify-between items-start gap-4">
            <div className="flex items-start gap-4 flex-1">
              {/* Portrait */}
              {!node.isSchool && !node.isMovement && (
                <div className="flex-shrink-0">
                  {!portraitError && portraitUrl ? (
                    <img
                      src={portraitUrl}
                      alt={node.name}
                      className="w-32 h-32 rounded-lg border-4 border-white shadow-lg object-cover"
                      onError={() => setPortraitError(true)}
                    />
                  ) : (
                    <img
                      src={placeholderUrl}
                      alt={node.name}
                      className="w-32 h-32 rounded-lg border-4 border-white shadow-lg object-cover"
                    />
                  )}
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{node.name}</h2>
                <p className="text-blue-100 text-lg">{node.period}</p>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="text-white hover:bg-blue-800 rounded p-2 transition-colors flex-shrink-0"
            >
              <X size={28} />
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* School Members Section */}
          {node.isSchool && node.members && (
            <section className="bg-gradient-to-br from-purple-50 to-purple-100 border-l-4 border-purple-500 p-6 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-200 rounded-lg">
                  <Users size={24} className="text-purple-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-purple-900">
                    Members of This School
                  </h3>
                  <p className="text-sm text-purple-700">
                    {node.members.length} {node.members.length === 1 ? 'member' : 'members'}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {node.members.map(memberId => {
                  const memberNode = nodes.find(n => n.id === memberId);
                  if (memberNode) {
                    const workCount = memberNode.works?.length || 0;
                    return (
                      <button
                        key={memberId}
                        onClick={() => {
                          if (onNavigateToNode) {
                            onNavigateToNode(memberNode);
                            onClose();
                          }
                        }}
                        className="text-left p-4 bg-white rounded-lg border-2 border-purple-200 hover:border-purple-400 hover:shadow-md transition-all flex items-center justify-between group"
                      >
                        <div className="flex-1">
                          <p className="font-bold text-purple-900 group-hover:text-purple-700 mb-1">
                            {memberNode.name}
                          </p>
                          <p className="text-sm text-purple-600 mb-1">{memberNode.period}</p>
                          {workCount > 0 && (
                            <p className="text-xs text-purple-500">
                              {workCount} {workCount === 1 ? 'work' : 'works'}
                            </p>
                          )}
                        </div>
                        <ExternalLink size={18} className="text-purple-400 group-hover:text-purple-600 ml-2 flex-shrink-0" />
                      </button>
                    );
                  }
                  return null;
                })}
              </div>
            </section>
          )}
          
          {/* Movement Members Section */}
          {node.isMovement && node.members && (
            <section className="bg-gradient-to-br from-red-50 to-red-100 border-l-4 border-red-500 p-6 rounded-lg shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-200 rounded-lg">
                  <Users size={24} className="text-red-700" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-900">
                    Members of This Movement
                  </h3>
                  <p className="text-sm text-red-700">
                    {node.members.length} {node.members.length === 1 ? 'member' : 'members'}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {node.members.map(memberId => {
                  const memberNode = nodes.find(n => n.id === memberId);
                  if (memberNode) {
                    const workCount = memberNode.works?.length || 0;
                    return (
                      <button
                        key={memberId}
                        onClick={() => {
                          if (onNavigateToNode) {
                            onNavigateToNode(memberNode);
                            onClose();
                          }
                        }}
                        className="text-left p-4 bg-white rounded-lg border-2 border-red-200 hover:border-red-400 hover:shadow-md transition-all flex items-center justify-between group"
                      >
                        <div className="flex-1">
                          <p className="font-bold text-red-900 group-hover:text-red-700 mb-1">
                            {memberNode.name}
                          </p>
                          <p className="text-sm text-red-600 mb-1">{memberNode.period}</p>
                          {workCount > 0 && (
                            <p className="text-xs text-red-500">
                              {workCount} {workCount === 1 ? 'work' : 'works'}
                            </p>
                          )}
                        </div>
                        <ExternalLink size={18} className="text-red-400 group-hover:text-red-600 ml-2 flex-shrink-0" />
                      </button>
                    );
                  }
                  return null;
                })}
              </div>
            </section>
          )}
          
          {/* Summary */}
          <section>
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <FileText size={20} />
              Summary
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              {renderTextWithTerms(node.content)}
            </p>
          </section>

          {/* Influenced By */}
          <section>
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <Users size={20} />
              Influenced By
            </h3>
            <div className="space-y-3">
              {node.influencedBy.map((influence, i) => {
                const influenceNode = nodes.find(n => n.id === influence.id);
                const isSchool = influenceNode?.isSchool;
                const isMovement = influenceNode?.isMovement;
                return (
                  <div key={i} className={`p-4 rounded-lg border-l-4 ${
                    isSchool ? 'bg-purple-50 border-purple-500' : 
                    isMovement ? 'bg-red-50 border-red-500' : 
                    'bg-blue-50 border-blue-500'
                  }`} style={{
                    borderLeftWidth: influence.strength ? `${Math.max(2, influence.strength * 2)}px` : '4px',
                    borderLeftColor: influence.strength ? (
                      influence.strength >= 4 ? '#1e40af' :
                      influence.strength >= 3 ? '#3b82f6' :
                      '#60a5fa'
                    ) : undefined
                  }}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-800">{influence.name}</p>
                          {isSchool && (
                            <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded font-semibold">
                              School
                            </span>
                          )}
                          {isMovement && (
                            <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded font-semibold">
                              Movement
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-1 italic">"{influence.how}"</p>
                        {isSchool && influenceNode.members && (
                          <p className="text-xs text-purple-700 mt-2">
                            <span className="font-semibold">Members:</span> {influenceNode.members.map(mid => {
                              const m = nodes.find(n => n.id === mid);
                              return m?.name;
                            }).filter(Boolean).join(', ')}
                          </p>
                        )}
                        {isMovement && influenceNode.members && (
                          <p className="text-xs text-red-700 mt-2">
                            <span className="font-semibold">Members:</span> {influenceNode.members.map(mid => {
                              const m = nodes.find(n => n.id === mid);
                              return m?.name;
                            }).filter(Boolean).join(', ')}
                          </p>
                        )}
                      </div>
                      {influenceNode && (
                        <button
                          onClick={() => {
                            if (onNavigateToNode) {
                              onNavigateToNode(influenceNode);
                              onClose();
                            }
                          }}
                          className={`ml-4 ${
                            isSchool ? 'text-purple-600 hover:text-purple-800' : 
                            isMovement ? 'text-red-600 hover:text-red-800' : 
                            'text-blue-600 hover:text-blue-800'
                          } transition-colors`}
                          title={`Navigate to ${influence.name}`}
                        >
                          <ExternalLink size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Influences */}
          <section>
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <ArrowRight size={20} />
              Influences
            </h3>
            <div className="space-y-3">
              {node.influences.map((influence, i) => {
                const influenceNode = nodes.find(n => n.id === influence.id);
                const isSchool = influenceNode?.isSchool;
                const isMovement = influenceNode?.isMovement;
                return (
                  <div key={i} className={`p-4 rounded-lg border-l-4 ${
                    isSchool ? 'bg-purple-50 border-purple-500' : 
                    isMovement ? 'bg-red-50 border-red-500' : 
                    'bg-green-50 border-green-500'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-gray-800">{influence.name}</p>
                          {isSchool && (
                            <span className="text-xs bg-purple-200 text-purple-800 px-2 py-1 rounded font-semibold">
                              School
                            </span>
                          )}
                          {isMovement && (
                            <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded font-semibold">
                              Movement
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-1 italic">"{influence.how}"</p>
                        {isSchool && influenceNode.members && (
                          <p className="text-xs text-purple-700 mt-2">
                            <span className="font-semibold">Members:</span> {influenceNode.members.map(mid => {
                              const m = nodes.find(n => n.id === mid);
                              return m?.name;
                            }).filter(Boolean).join(', ')}
                          </p>
                        )}
                        {isMovement && influenceNode.members && (
                          <p className="text-xs text-red-700 mt-2">
                            <span className="font-semibold">Members:</span> {influenceNode.members.map(mid => {
                              const m = nodes.find(n => n.id === mid);
                              return m?.name;
                            }).filter(Boolean).join(', ')}
                          </p>
                        )}
                      </div>
                      {influenceNode && (
                        <button
                          onClick={() => {
                            if (onNavigateToNode) {
                              onNavigateToNode(influenceNode);
                              onClose();
                            }
                          }}
                          className={`ml-4 ${
                            isSchool ? 'text-purple-600 hover:text-purple-800' : 
                            isMovement ? 'text-red-600 hover:text-red-800' : 
                            'text-green-600 hover:text-green-800'
                          } transition-colors`}
                          title={`Navigate to ${influence.name}`}
                        >
                          <ExternalLink size={18} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Key Works from Members (for Schools/Movements) */}
          {(node.isSchool || node.isMovement) && node.members && node.members.length > 0 && (
            <section>
              <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
                <BookOpen size={20} />
                Key Works from Members
              </h3>
              <div className="space-y-4">
                {node.members.map(memberId => {
                  const memberNode = nodes.find(n => n.id === memberId);
                  if (!memberNode || !memberNode.works || memberNode.works.length === 0) return null;
                  
                  // Show first 2-3 major works from each member
                  const keyWorks = memberNode.works.slice(0, 3);
                  
                  return (
                    <div key={memberId} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                      <h4 className="font-semibold text-lg text-gray-800 mb-3 flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          node.isSchool ? 'bg-purple-200 text-purple-800' : 'bg-red-200 text-red-800'
                        }`}>
                          {memberNode.name}
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {keyWorks.map((work, i) => {
                          const workKey = getWorkKey(memberNode.name, work.title);
                          const isRead = readWorks.includes(workKey);
                          const isUnlocked = isWorkUnlocked(memberNode.name, work.title, readWorks, nodes);
                          
                          return (
                            <div
                              key={i}
                              className={`p-3 rounded border ${
                                isRead ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-white'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 flex-1">
                                  <button
                                    onClick={() => onToggleWorkRead(workKey)}
                                    disabled={!isUnlocked}
                                    className={`flex items-center gap-2 ${
                                      !isUnlocked 
                                        ? 'cursor-not-allowed opacity-50' 
                                        : 'cursor-pointer hover:opacity-80'
                                    }`}
                                  >
                                    {isRead ? (
                                      <CheckCircle2 size={20} className="text-green-600" />
                                    ) : (
                                      <div className={`w-5 h-5 border-2 rounded ${
                                        isUnlocked 
                                          ? 'border-gray-400 hover:border-green-500' 
                                          : 'border-red-400'
                                      }`} />
                                    )}
                                  </button>
                                  <div className="flex-1">
                                    <h5 className="font-semibold text-gray-800">{work.title}</h5>
                                    {(work.readingTime || work.difficulty) && (
                                      <div className="flex items-center gap-3 mt-1">
                                        {work.readingTime && (
                                          <span className="text-xs text-gray-500 flex items-center gap-1">
                                            <Clock size={12} />
                                            {work.readingTime}
                                          </span>
                                        )}
                                        {work.difficulty && (
                                          <span className={`text-xs px-2 py-0.5 rounded font-semibold ${
                                            work.difficulty === 'Very Difficult' ? 'bg-red-200 text-red-800' :
                                            work.difficulty === 'Difficult' ? 'bg-orange-200 text-orange-800' :
                                            work.difficulty === 'Moderate' ? 'bg-yellow-200 text-yellow-800' :
                                            'bg-green-200 text-green-800'
                                          }`}>
                                            {work.difficulty}
                                          </span>
                                        )}
                                      </div>
                                    )}
                                    {work.summary && (
                                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{work.summary}</p>
                                    )}
                                  </div>
                                </div>
                                <button
                                  onClick={() => {
                                    if (onNavigateToNode) {
                                      onNavigateToNode(memberNode);
                                      onClose();
                                    }
                                  }}
                                  className="ml-3 text-blue-600 hover:text-blue-800 transition-colors"
                                  title={`View ${memberNode.name}`}
                                >
                                  <ExternalLink size={16} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Important Works */}
          <section>
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <BookOpen size={20} />
              Important Works
            </h3>
            <div className="space-y-4">
              {node.works && node.works.length > 0 ? (
                node.works.map((work, i) => {
                const workKey = getWorkKey(node.name, work.title);
                const isRead = readWorks.includes(workKey);
                const isUnlocked = isWorkUnlocked(node.name, work.title, readWorks, nodes);
                const missingPrereqs = getMissingPrerequisites(node.name, work.title, readWorks, nodes);
                
                return (
                  <div 
                    key={i} 
                    className={`border rounded-lg overflow-hidden ${
                      !isUnlocked 
                        ? 'border-red-300 bg-red-50 opacity-75' 
                        : isRead 
                        ? 'border-green-300 bg-green-50' 
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={() => {
                            // Always allow marking as read, even if prerequisites aren't met
                            onToggleWorkRead(workKey);
                            // Also toggle the locked blurb if it's locked and not read
                            if (!isUnlocked && !isRead) {
                              setShowLockedBlurb(prev => ({ ...prev, [i]: !prev[i] }));
                            }
                          }}
                          className="flex items-center gap-2 cursor-pointer hover:opacity-80"
                        >
                          {isRead ? (
                            <CheckCircle2 size={24} className="text-green-600" />
                          ) : (
                            <div className={`w-6 h-6 border-2 rounded ${
                              isUnlocked 
                                ? 'border-gray-400 hover:border-green-500' 
                                : 'border-red-400'
                            }`} />
                          )}
                        </button>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h4 
                              onClick={() => {
                                if (!isUnlocked) {
                                  setShowLockedBlurb(prev => ({ ...prev, [i]: !prev[i] }));
                                }
                              }}
                              className={`font-semibold text-lg ${
                                !isUnlocked ? 'text-gray-700 cursor-pointer hover:text-red-700' : 'text-gray-800'
                              }`}
                            >
                              {work.title}
                            </h4>
                            {!isUnlocked && (
                              <Lock size={16} className="text-red-500" />
                            )}
                            {isRead && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                Read
                              </span>
                            )}
                          </div>
                          {(work.readingTime || work.difficulty) && (
                            <div className="flex items-center gap-3 mt-1">
                              {work.readingTime && (
                                <span className="text-xs text-gray-500 flex items-center gap-1">
                                  <Clock size={12} />
                                  {work.readingTime}
                                </span>
                              )}
                              {work.difficulty && (
                                <span className={`text-xs px-2 py-0.5 rounded font-semibold ${
                                  work.difficulty === 'Very Difficult' ? 'bg-red-200 text-red-800' :
                                  work.difficulty === 'Difficult' ? 'bg-orange-200 text-orange-800' :
                                  work.difficulty === 'Moderate' ? 'bg-yellow-200 text-yellow-800' :
                                  'bg-green-200 text-green-800'
                                }`}>
                                  {work.difficulty}
                                </span>
                              )}
                            </div>
                          )}
                          {!isUnlocked && missingPrereqs.length > 0 && !showLockedBlurb[i] && (
                            <p className="text-xs text-red-600 mt-1">
                              Requires: {missingPrereqs.slice(0, 2).map(p => p.work).join(', ')}
                              {missingPrereqs.length > 2 && ` +${missingPrereqs.length - 2} more`}
                              <span 
                                className="text-red-700 font-semibold ml-2 cursor-pointer hover:underline" 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowLockedBlurb(prev => ({ ...prev, [i]: true }));
                                }}
                              >
                                (Click to see what you're missing)
                              </span>
                            </p>
                          )}
                          {!isUnlocked && showLockedBlurb[i] && missingPrereqs.length > 0 && (
                            <div className="mt-3 p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
                              <p className="text-sm font-semibold text-orange-900 mb-3">
                                📖 What You're Missing Without These Prerequisites:
                              </p>
                              <div className="space-y-3">
                                {missingPrereqs.map((prereq, j) => {
                                  const { author, title } = parseWorkString(prereq.work);
                                  const authorNode = nodes.find(n => n.name === author);
                                  const prereqWorkKey = authorNode ? getWorkKey(authorNode.name, title) : null;
                                  const isPrereqRead = prereqWorkKey ? readWorks.includes(prereqWorkKey) : false;
                                  
                                  return (
                                    <div key={j} className={`p-3 rounded border ${
                                      isPrereqRead ? 'bg-green-50 border-green-300' : 'bg-white border-orange-200'
                                    }`}>
                                      <div className="flex items-start justify-between mb-2">
                                        <div className="flex-1">
                                          <button
                                            onClick={() => {
                                              if (authorNode && onNavigateToNode) {
                                                onNavigateToNode(authorNode);
                                                onClose();
                                              }
                                            }}
                                            className="text-left w-full hover:opacity-80"
                                          >
                                            <p className={`font-semibold mb-1 flex items-center gap-2 ${
                                              isPrereqRead ? 'text-green-800' : 'text-orange-800'
                                            }`}>
                                              {prereq.work}
                                              {isPrereqRead && (
                                                <CheckCircle2 size={16} className="text-green-600" />
                                              )}
                                              {!isPrereqRead && (
                                                <Lock size={16} className="text-orange-500" />
                                              )}
                                            </p>
                                            <p className="text-xs text-gray-600">
                                              Click to navigate to {author}
                                            </p>
                                          </button>
                                        </div>
                                        {authorNode && (
                                          <button
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              if (prereqWorkKey) {
                                                onToggleWorkRead(prereqWorkKey);
                                              }
                                            }}
                                            className={`ml-2 p-2 rounded transition-colors ${
                                              isPrereqRead
                                                ? 'bg-green-200 hover:bg-green-300 text-green-800'
                                                : 'bg-orange-200 hover:bg-orange-300 text-orange-800'
                                            }`}
                                            title={isPrereqRead ? 'Mark as unread' : 'Mark as read'}
                                          >
                                            {isPrereqRead ? (
                                              <CheckCircle2 size={18} />
                                            ) : (
                                              <BookOpen size={18} />
                                            )}
                                          </button>
                                        )}
                                      </div>
                                      {prereq.why && (
                                        <p className="text-sm text-orange-900 leading-relaxed italic mb-2">
                                          "{prereq.why}"
                                        </p>
                                      )}
                                      {prereq.concepts && prereq.concepts.length > 0 && (
                                        <div className="mt-2">
                                          <p className="text-xs font-semibold text-orange-700 mb-1">Key Concepts You'll Miss:</p>
                                          <div className="flex flex-wrap gap-1">
                                            {prereq.concepts.map((concept, k) => (
                                              <span key={k} className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">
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
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setShowLockedBlurb(prev => ({ ...prev, [i]: false }));
                                }}
                                className="mt-3 text-xs text-orange-700 hover:text-orange-900 font-semibold"
                              >
                                Hide details
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleWork(i)}
                        className="text-gray-500 hover:text-gray-700 ml-4"
                      >
                        {expandedWorks[i] ? '−' : '+'}
                      </button>
                    </div>
                    {expandedWorks[i] && (
                      <div className={`p-4 space-y-3 ${
                        !isUnlocked ? 'bg-red-50' : 'bg-white'
                      }`}>
                        {!isUnlocked && (
                          <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded mb-3">
                            <p className="text-sm font-semibold text-red-800 mb-3">
                              🔒 This work is locked. You need to read the following first:
                            </p>
                            <div className="space-y-4">
                              {missingPrereqs.map((prereq, j) => {
                                const { author, title } = parseWorkString(prereq.work);
                                const authorNode = nodes.find(n => n.name === author);
                                const prereqWorkKey = authorNode ? getWorkKey(authorNode.name, title) : null;
                                const isPrereqRead = prereqWorkKey ? readWorks.includes(prereqWorkKey) : false;
                                
                                return (
                                  <div key={j} className={`p-3 rounded border ${
                                    isPrereqRead ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-200'
                                  }`}>
                                    <div className="flex items-start justify-between mb-2">
                                      <div className="flex-1">
                                        <button
                                          onClick={() => {
                                            if (authorNode && onNavigateToNode) {
                                              onNavigateToNode(authorNode);
                                              onClose();
                                            }
                                          }}
                                          className={`text-sm font-semibold hover:opacity-80 flex items-center gap-2 w-full text-left ${
                                            isPrereqRead ? 'text-green-800' : 'text-red-900 hover:text-red-700'
                                          }`}
                                        >
                                          <span>{prereq.work}</span>
                                          {isPrereqRead && (
                                            <CheckCircle2 size={16} className="text-green-600" />
                                          )}
                                          {!isPrereqRead && (
                                            <Lock size={16} className="text-red-500" />
                                          )}
                                          {authorNode && <ExternalLink size={14} />}
                                        </button>
                                        <p className="text-xs text-gray-600 mt-1">
                                          Click to navigate to {author}
                                        </p>
                                      </div>
                                      {authorNode && (
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            if (prereqWorkKey) {
                                              onToggleWorkRead(prereqWorkKey);
                                            }
                                          }}
                                          className={`ml-2 p-2 rounded transition-colors ${
                                            isPrereqRead
                                              ? 'bg-green-200 hover:bg-green-300 text-green-800'
                                              : 'bg-red-200 hover:bg-red-300 text-red-800'
                                          }`}
                                          title={isPrereqRead ? 'Mark as unread' : 'Mark as read'}
                                        >
                                          {isPrereqRead ? (
                                            <CheckCircle2 size={18} />
                                          ) : (
                                            <BookOpen size={18} />
                                          )}
                                        </button>
                                      )}
                                    </div>
                                    
                                    {prereq.why && (
                                      <div className="mt-2 pt-2 border-t border-red-200">
                                        <p className="text-xs font-semibold text-red-800 mb-1">Why This Is Needed:</p>
                                        <p className="text-xs text-red-700 leading-relaxed italic">
                                          {prereq.why}
                                        </p>
                                      </div>
                                    )}
                                    
                                    {prereq.concepts && prereq.concepts.length > 0 && (
                                      <div className="mb-2 mt-2">
                                        <p className="text-xs font-semibold text-red-800 mb-1">Missing Concepts:</p>
                                        <div className="flex flex-wrap gap-1">
                                          {prereq.concepts.map((concept, k) => (
                                            <span key={k} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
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
                            
                            {work.keyConcepts && work.keyConcepts.length > 0 && (
                              <div className="mt-4 pt-3 border-t border-red-300">
                                <p className="text-sm font-semibold text-red-800 mb-2">
                                  Key Concepts in This Work (You'll Need the Prerequisites Above):
                                </p>
                                <ul className="text-sm text-red-700 space-y-1">
                                  {work.keyConcepts.map((concept, j) => (
                                    <li key={j} className="flex items-start">
                                      <span className="mr-2">•</span>
                                      <span>{renderConcept(concept)}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        )}
                        {isUnlocked && work.keyConcepts && work.keyConcepts.length > 0 && (
                          <div className="bg-blue-50 border-l-4 border-blue-500 p-3 rounded mb-3">
                            <p className="text-sm font-semibold text-blue-800 mb-2">
                              📚 Key Concepts to Understand Before Reading:
                            </p>
                            <ul className="text-sm text-blue-700 space-y-1">
                              {work.keyConcepts.map((concept, j) => (
                                <li key={j} className="flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{renderConcept(concept)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div>
                          <p className={`leading-relaxed text-lg ${
                            !isUnlocked ? 'text-gray-500' : 'text-gray-700'
                          }`}>
                            {renderTextWithTerms(work.summary)}
                          </p>
                          {work.whyImportant && (
                            <div className="mt-3 p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
                              <p className="text-sm font-semibold text-yellow-800 mb-1">Why This Matters:</p>
                              <p className="text-sm text-yellow-900 leading-relaxed">{work.whyImportant}</p>
                            </div>
                          )}
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
                            <p className="text-sm font-semibold text-gray-700 mb-1">Inspired By:</p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {work.inspiredBy.map((item, j) => (
                                <li key={j} className="flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-orange-50 p-3 rounded border-l-4 border-orange-500">
                            <p className="text-sm font-semibold text-gray-700 mb-1">Inspires:</p>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {work.inspires.map((item, j) => (
                                <li key={j} className="flex items-start">
                                  <span className="mr-2">•</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }))
              : (
                <p className="text-gray-600 text-center py-8">
                  {node.isSchool || node.isMovement 
                    ? 'This school/movement does not have its own works. See "Key Works from Members" above for important works by members.'
                    : 'No works available for this entry.'}
                </p>
              )}
            </div>
          </section>

          {/* Secondary Sources Section */}
          {(() => {
            const sources = getSecondarySources(node.id);
            if (!sources || !sources.sources || sources.sources.length === 0) return null;
            
            return (
              <section className="border-t-2 pt-6">
                <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
                  <Book size={20} />
                  Definitive Secondary Sources
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Authoritative scholarly works for understanding {node.name}
                </p>
                <div className="space-y-4">
                  {sources.sources.map((source, index) => (
                    <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg text-gray-800">{source.title}</h4>
                          <p className="text-sm text-gray-600">
                            {source.author} ({source.year}) • {source.type}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-3 leading-relaxed">{source.description}</p>
                      <div className="mb-2">
                        <p className="text-sm font-semibold text-gray-700 mb-1">Key Topics:</p>
                        <div className="flex flex-wrap gap-2">
                          {source.keyTopics.map((topic, i) => (
                            <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 italic">{source.importance}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          })()}

          {/* Notes Section */}
          <section className="border-t-2 pt-6">
            <h3 className="font-bold text-xl text-gray-800 mb-3 flex items-center gap-2">
              <FileText size={20} />
              Your Notes
            </h3>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Add your personal notes about this figure or movement..."
              className="w-full h-40 p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleSaveNote}
              className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <Save size={18} />
              Save Note
            </button>
            {notes[node.id] && (
              <p className="text-sm text-gray-500 mt-2">Note saved locally</p>
            )}
          </section>
        </div>
      </div>
      
      {/* Term Modal */}
      {selectedTerm && (
        <TermModal
          term={selectedTerm}
          onClose={() => setSelectedTerm(null)}
          onNavigateToNode={onNavigateToNode}
        />
      )}
      {selectedConcept && (
        <ConceptModal
          concept={selectedConcept}
          onClose={() => setSelectedConcept(null)}
          onNavigateToNode={onNavigateToNode}
        />
      )}
    </div>
  );
};

export default NodeDetailModal;
