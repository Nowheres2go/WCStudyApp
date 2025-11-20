import React, { useState, useEffect } from 'react';
import { nodes } from '../data/intellectualHistory';
import { Bookmark, X, Star } from 'lucide-react';

const BookmarksPanel = ({ isOpen, onClose, onNodeClick, bookmarks = [] }) => {

  const bookmarkedNodes = nodes.filter(n => bookmarks.includes(n.id));

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl z-40 overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Bookmark size={20} />
          Bookmarks
        </h2>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X size={20} />
        </button>
      </div>

      <div className="p-4 space-y-2">
        {bookmarkedNodes.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No bookmarks yet</p>
        ) : (
          bookmarkedNodes.map(node => (
            <button
              key={node.id}
              onClick={() => onNodeClick(node)}
              className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
            >
              <div className="font-semibold text-gray-800">{node.name}</div>
              <div className="text-sm text-gray-500">{node.period}</div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export const BookmarkButton = ({ nodeId, isBookmarked, onToggle }) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle(nodeId);
      }}
      className={`p-2 rounded-full transition-colors ${
        isBookmarked
          ? 'bg-yellow-100 text-yellow-600'
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
      }`}
    >
      <Star size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
    </button>
  );
};

export default BookmarksPanel;

