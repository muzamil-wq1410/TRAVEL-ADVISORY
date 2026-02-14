import { SavedAdvisory, TravelAdvisoryResponse, UserTravelData } from '../types';

const STORAGE_KEY = 'sentinel_saved_reports';

export const getSavedReports = (): SavedAdvisory[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to load reports", e);
    return [];
  }
};

export const saveReport = (input: UserTravelData, report: TravelAdvisoryResponse): SavedAdvisory => {
  const reports = getSavedReports();
  const newReport: SavedAdvisory = {
    id: crypto.randomUUID(),
    timestamp: Date.now(),
    input,
    report
  };
  // Prepend to list
  localStorage.setItem(STORAGE_KEY, JSON.stringify([newReport, ...reports]));
  return newReport;
};

export const deleteReport = (id: string): SavedAdvisory[] => {
  const reports = getSavedReports().filter(r => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  return reports;
};