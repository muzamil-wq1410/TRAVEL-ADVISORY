import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import TravelForm from './components/TravelForm';
import AdvisoryReport from './components/AdvisoryReport';
import SavedReportsList from './components/SavedReportsList';
import { UserTravelData, TravelAdvisoryResponse, SavedAdvisory } from './types';
import { generateTravelAdvisory } from './services/geminiService';
import { getSavedReports, saveReport, deleteReport } from './services/storageService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [currentInput, setCurrentInput] = useState<UserTravelData | null>(null);
  const [report, setReport] = useState<TravelAdvisoryResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Storage state
  const [savedReports, setSavedReports] = useState<SavedAdvisory[]>([]);
  const [isCurrentReportSaved, setIsCurrentReportSaved] = useState(false);

  // Load reports on mount
  useEffect(() => {
    setSavedReports(getSavedReports());
  }, []);

  const handleFormSubmit = async (data: UserTravelData) => {
    setStep('loading');
    setError(null);
    setCurrentInput(data);
    setIsCurrentReportSaved(false); // Reset saved state for new search
    
    try {
      const advisory = await generateTravelAdvisory(data);
      setReport(advisory);
      setStep('result');
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred. Please check your API key and try again.");
      setStep('form');
    }
  };

  const handleReset = () => {
    setReport(null);
    setCurrentInput(null);
    setStep('form');
    setError(null);
    setIsCurrentReportSaved(false);
  };

  // Save functionality
  const handleSaveReport = () => {
    if (currentInput && report && !isCurrentReportSaved) {
      saveReport(currentInput, report);
      setSavedReports(getSavedReports()); // Refresh list
      setIsCurrentReportSaved(true);
    }
  };

  // Delete functionality
  const handleDeleteReport = (id: string) => {
    if (window.confirm("Are you sure you want to delete this report?")) {
        const updated = deleteReport(id);
        setSavedReports(updated);
    }
  };

  // Load from history
  const handleSelectReport = (saved: SavedAdvisory) => {
    setCurrentInput(saved.input);
    setReport(saved.report);
    setIsCurrentReportSaved(true); // It's already saved
    setStep('result');
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout>
      {error && (
        <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 animate-pulse">
          <AlertCircle className="mt-0.5 flex-shrink-0" size={20} />
          <div>
            <h4 className="font-bold">Error</h4>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      )}

      {step === 'form' && (
        <>
          <TravelForm onSubmit={handleFormSubmit} isLoading={false} />
          <SavedReportsList 
            reports={savedReports} 
            onSelect={handleSelectReport} 
            onDelete={handleDeleteReport} 
          />
        </>
      )}

      {step === 'loading' && (
        <div className="w-full max-w-2xl mx-auto">
             <TravelForm onSubmit={() => {}} isLoading={true} />
        </div>
      )}

      {step === 'result' && report && (
        <AdvisoryReport 
          data={report} 
          destination={currentInput?.destination || 'Unknown Destination'}
          onReset={handleReset} 
          onSave={handleSaveReport}
          isSaved={isCurrentReportSaved}
        />
      )}
    </Layout>
  );
};

export default App;
