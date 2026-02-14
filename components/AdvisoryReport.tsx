import React, { useState } from 'react';
import { TravelAdvisoryResponse, Verdict, RiskLevel } from '../types';
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Plane, 
  FileText, 
  Thermometer, 
  ShieldAlert, 
  DollarSign, 
  ListTodo,
  AlertOctagon,
  Save,
  Mail,
  ArrowLeft,
  Bell,
  Check
} from 'lucide-react';

interface AdvisoryReportProps {
  data: TravelAdvisoryResponse;
  destination: string;
  onReset: () => void;
  onSave: () => void;
  isSaved: boolean;
}

const AdvisoryReport: React.FC<AdvisoryReportProps> = ({ data, destination, onReset, onSave, isSaved }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  
  const getRiskColor = (level: RiskLevel) => {
    switch(level) {
      case RiskLevel.Low: return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case RiskLevel.Medium: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case RiskLevel.High: return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const getVerdictBadge = (verdict: Verdict) => {
    switch(verdict) {
      case Verdict.YES:
        return (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-full font-bold shadow-sm text-sm sm:text-base">
            <CheckCircle size={20} /> APPROVED
          </div>
        );
      case Verdict.CAUTION:
        return (
          <div className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-full font-bold shadow-sm text-sm sm:text-base">
            <AlertTriangle size={20} /> CAUTION
          </div>
        );
      case Verdict.NOT_RECOMMENDED:
        return (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-full font-bold shadow-sm text-sm sm:text-base">
            <XCircle size={20} /> AVOID
          </div>
        );
    }
  };

  const handleEmailShare = () => {
    const subject = `Travel Advisory Report: ${destination}`;
    const body = `Sentinel Travel Advisory for ${destination}\n\n` +
      `SUMMARY: ${data.summary}\n\n` +
      `VERDICT: ${data.recommendation.verdict}\n` +
      `REASON: ${data.recommendation.reason}\n\n` +
      `RISK LEVEL: ${data.risks.level}\n\n` +
      `VISA: ${data.visa.status}\n\n` +
      `Visit the app for full details.`;
    
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Logic to send email to backend would go here
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000); // Reset for demo purposes
      setEmail('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up pb-12">
      
      {/* Actions Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-colors"
        >
          <ArrowLeft size={20} /> Back to Search
        </button>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={handleEmailShare}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm font-medium"
          >
            <Mail size={18} /> Share
          </button>
          <button 
            onClick={onSave}
            disabled={isSaved}
            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg shadow-sm font-medium transition-colors ${
              isSaved 
                ? 'bg-emerald-100 text-emerald-700 border border-emerald-200 cursor-default' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isSaved ? <><CheckCircle size={18} /> Saved</> : <><Save size={18} /> Save Report</>}
          </button>
        </div>
      </div>

      {/* Header Summary Card */}
      <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-1">Assessment: {destination}</h2>
            <p className="text-slate-600">{data.summary}</p>
          </div>
          <div className="flex-shrink-0">
            {getVerdictBadge(data.recommendation.verdict)}
          </div>
        </div>
        {data.recommendation.reason && (
           <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm text-slate-700 italic">
             "{data.recommendation.reason}"
           </div>
        )}
      </div>

      {/* Subscribe to Alerts Section */}
      <div className="bg-indigo-900 rounded-xl shadow-lg p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-800 rounded-full opacity-50 blur-xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
              <Bell size={20} className="text-yellow-400" />
              Get Critical Travel Updates
            </h3>
            <p className="text-indigo-200 text-sm">
              We'll notify you if the risk level changes for <strong>{destination}</strong> or if new visa rules apply.
            </p>
          </div>
          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            {subscribed ? (
               <div className="flex items-center gap-2 px-6 py-2 bg-green-500/20 border border-green-500/50 text-green-300 rounded-lg font-medium animate-pulse">
                 <Check size={18} /> You are subscribed!
               </div>
            ) : (
              <>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-indigo-800/50 border border-indigo-700 text-white placeholder-indigo-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full sm:w-64"
                />
                <button 
                  type="submit"
                  className="px-4 py-2 bg-yellow-400 text-indigo-900 font-bold rounded-lg hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-400/20"
                >
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Visa & Entry */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-indigo-50 px-6 py-3 border-b border-indigo-100 flex items-center gap-2">
            <FileText className="text-indigo-600" size={20} />
            <h3 className="font-semibold text-indigo-900">Visa & Entry Requirements</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Status</span>
              <span className="font-bold text-slate-800">{data.visa.status}</span>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Requirements:</p>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                {data.visa.details.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
            {data.visa.transitRules && (
              <div className="bg-slate-50 p-3 rounded text-sm text-slate-700 border border-slate-100">
                <span className="font-semibold">Transit:</span> {data.visa.transitRules}
              </div>
            )}
          </div>
        </div>

        {/* Risks */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-red-50 px-6 py-3 border-b border-red-100 flex items-center gap-2">
            <ShieldAlert className="text-red-600" size={20} />
            <h3 className="font-semibold text-red-900">Risk Assessment</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">Overall Level</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getRiskColor(data.risks.level)}`}>
                {data.risks.level.toUpperCase()}
              </span>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Advisories:</p>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                {data.risks.warnings.map((w, i) => <li key={i}>{w}</li>)}
              </ul>
            </div>
             {data.risks.scams.length > 0 && (
                <div className="bg-orange-50 p-3 rounded border border-orange-100">
                  <p className="text-xs font-bold text-orange-800 mb-1 flex items-center gap-1"><AlertOctagon size={12}/> Common Scams</p>
                  <ul className="text-xs text-orange-800 space-y-1">
                     {data.risks.scams.map((s, i) => <li key={i}>• {s}</li>)}
                  </ul>
                </div>
             )}
          </div>
        </div>

        {/* Health */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-emerald-50 px-6 py-3 border-b border-emerald-100 flex items-center gap-2">
            <Thermometer className="text-emerald-600" size={20} />
            <h3 className="font-semibold text-emerald-900">Health & Insurance</h3>
          </div>
          <div className="p-6 space-y-4">
             <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Vaccinations:</p>
              {data.health.vaccines.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {data.health.vaccines.map((v, i) => (
                        <span key={i} className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-xs border border-emerald-100">{v}</span>
                    ))}
                </div>
              ) : (
                  <p className="text-sm text-slate-500">No specific mandates found.</p>
              )}
            </div>
            <div>
                 <p className="text-sm font-medium text-slate-700 mb-1">Insurance:</p>
                 <p className="text-sm text-slate-600">{data.health.insurance}</p>
            </div>
          </div>
        </div>

         {/* Transit & Airport */}
         <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-blue-50 px-6 py-3 border-b border-blue-100 flex items-center gap-2">
            <Plane className="text-blue-600" size={20} />
            <h3 className="font-semibold text-blue-900">Airport & Logistics</h3>
          </div>
          <div className="p-6 space-y-4">
             <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-600">Leave Airport?</span>
                <span className={`text-sm font-bold ${data.transit.canLeaveAirport ? 'text-green-600' : 'text-red-600'}`}>
                    {data.transit.canLeaveAirport ? 'Likely Allowed' : 'Restricted/Visa Needed'}
                </span>
             </div>
             <div>
                 <p className="text-sm font-medium text-slate-700 mb-1">Baggage:</p>
                 <p className="text-sm text-slate-600">{data.transit.baggageRules}</p>
            </div>
            <div>
                 <p className="text-sm font-medium text-slate-700 mb-1">Guidance:</p>
                 <p className="text-sm text-slate-600">{data.transit.guidance}</p>
            </div>
          </div>
        </div>

        {/* Costs */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden md:col-span-2">
          <div className="bg-amber-50 px-6 py-3 border-b border-amber-100 flex items-center gap-2">
            <DollarSign className="text-amber-600" size={20} />
            <h3 className="font-semibold text-amber-900">Cost Optimization & Routing</h3>
          </div>
          <div className="p-6">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h4 className="text-sm font-bold text-amber-800 mb-2">Money Saving Tips</h4>
                    <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        {data.costs.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                </div>
                <div>
                     <h4 className="text-sm font-bold text-amber-800 mb-2">Routing Advice</h4>
                     <p className="text-sm text-slate-600 bg-amber-50/50 p-3 rounded border border-amber-100">
                         {data.costs.routing}
                     </p>
                </div>
             </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-slate-800 rounded-xl shadow-lg border border-slate-700 overflow-hidden md:col-span-2 text-white">
          <div className="bg-slate-900 px-6 py-3 border-b border-slate-700 flex items-center gap-2">
            <ListTodo className="text-blue-400" size={20} />
            <h3 className="font-semibold text-slate-100">Pre-Departure Checklist</h3>
          </div>
          <div className="p-6">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {data.checklist.map((item, i) => (
                     <div key={i} className="flex items-start gap-3 p-3 bg-slate-700/50 rounded hover:bg-slate-700 transition-colors">
                        <div className="mt-0.5 min-w-[16px] h-4 w-4 rounded border border-slate-400"></div>
                        <span className="text-sm text-slate-200">{item}</span>
                     </div>
                 ))}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdvisoryReport;