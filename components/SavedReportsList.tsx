import React from 'react';
import { SavedAdvisory, Verdict } from '../types';
import { Calendar, MapPin, ArrowRight, Trash2, Eye, History } from 'lucide-react';

interface SavedReportsListProps {
  reports: SavedAdvisory[];
  onSelect: (report: SavedAdvisory) => void;
  onDelete: (id: string) => void;
}

const SavedReportsList: React.FC<SavedReportsListProps> = ({ reports, onSelect, onDelete }) => {
  if (reports.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 animate-fade-in-up">
      <div className="flex items-center gap-2 mb-4 text-slate-800">
        <History size={20} className="text-blue-600" />
        <h2 className="text-xl font-bold">Saved Reports</h2>
      </div>
      
      <div className="grid gap-4">
        {reports.map((item) => (
          <div 
            key={item.id} 
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex-1 cursor-pointer" onClick={() => onSelect(item)}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${
                  item.report.recommendation.verdict === Verdict.YES ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                  item.report.recommendation.verdict === Verdict.CAUTION ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                  'bg-red-50 text-red-700 border-red-100'
                }`}>
                  {item.report.recommendation.verdict}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-slate-800 font-semibold text-lg">
                <MapPin size={16} className="text-slate-400" />
                <span>{item.input.destination}</span>
              </div>

              <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {item.input.travelDateStart}
                </div>
                <div className="flex items-center gap-1">
                    <span className="text-xs px-2 py-0.5 bg-slate-100 rounded-full">{item.input.purpose}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:border-l sm:border-slate-100 sm:pl-4 pt-2 sm:pt-0 border-t border-slate-100 sm:border-t-0">
              <button 
                onClick={() => onSelect(item)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium text-sm transition-colors"
              >
                <Eye size={16} /> View
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                className="flex-none p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Report"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SavedReportsList;
