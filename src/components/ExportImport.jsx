import React, { useState } from 'react';
import { Download, Upload, FileText } from 'lucide-react';

const ExportImport = ({ isOpen, onClose, notes, readWorks, bookmarks }) => {
  const [exportData, setExportData] = useState(null);

  const handleExport = () => {
    const data = {
      notes,
      readWorks,
      bookmarks,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `intellectual-history-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportData(data);
  };

  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (data.notes) {
          localStorage.setItem('intellectualHistoryNotes', JSON.stringify(data.notes));
        }
        if (data.readWorks) {
          localStorage.setItem('intellectualHistoryReadWorks', JSON.stringify(data.readWorks));
        }
        if (data.bookmarks) {
          localStorage.setItem('intellectualHistoryBookmarks', JSON.stringify(data.bookmarks));
        }
        
        alert('Data imported successfully! Please refresh the page.');
      } catch (error) {
        alert('Error importing data: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">Export / Import Data</h2>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                <Download size={20} />
                Export
              </h3>
              <p className="text-sm text-blue-700 mb-3">
                Download your notes, reading progress, and bookmarks as a JSON file.
              </p>
              <button
                onClick={handleExport}
                className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
              >
                Export Data
              </button>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                <Upload size={20} />
                Import
              </h3>
              <p className="text-sm text-green-700 mb-3">
                Import previously exported data from a JSON file.
              </p>
              <label className="block">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                />
                <span className="w-full py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 cursor-pointer block text-center">
                  Choose File to Import
                </span>
              </label>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportImport;

