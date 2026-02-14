import React, { useState } from 'react';
import { UserTravelData } from '../types';
import { Plane, Calendar, Wallet, User, MapPin, ArrowRight, Globe } from 'lucide-react';

interface TravelFormProps {
  onSubmit: (data: UserTravelData) => void;
  isLoading: boolean;
}

const TravelForm: React.FC<TravelFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserTravelData>({
    nationality: '',
    departureCity: '',
    destination: '',
    transitCountries: '',
    travelDateStart: '',
    travelDateEnd: '',
    budget: '',
    purpose: 'Tourism'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Plan Your Trip Safely</h1>
        <p className="text-slate-600 text-lg">
          Get instant, professional advice on visas, risks, health requirements, and costs for your next journey.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-blue-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg flex items-center gap-2">
            <Plane size={20} />
            Trip Details
          </h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                <User size={16} className="text-slate-400" /> Nationality
              </label>
              <input
                type="text"
                name="nationality"
                required
                placeholder="e.g. American, French"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={formData.nationality}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                <Globe size={16} className="text-slate-400" /> Purpose
              </label>
              <select
                name="purpose"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
                value={formData.purpose}
                onChange={handleChange}
              >
                <option value="Tourism">Tourism</option>
                <option value="Business">Business</option>
                <option value="Work">Work</option>
                <option value="Transit">Transit</option>
                <option value="Family Visit">Family Visit</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
               <div className="flex-1 space-y-2">
                 <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                    <MapPin size={16} className="text-slate-400" /> From
                 </label>
                 <input
                  type="text"
                  name="departureCity"
                  required
                  placeholder="City, Country"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={formData.departureCity}
                  onChange={handleChange}
                />
               </div>
               <div className="pt-8 text-slate-400">
                 <ArrowRight size={20} />
               </div>
               <div className="flex-1 space-y-2">
                 <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                    <MapPin size={16} className="text-slate-400" /> To
                 </label>
                 <input
                  type="text"
                  name="destination"
                  required
                  placeholder="City, Country"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  value={formData.destination}
                  onChange={handleChange}
                />
               </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
              <MapPin size={16} className="text-slate-400" /> Transit (Optional)
            </label>
            <input
              type="text"
              name="transitCountries"
              placeholder="e.g. Dubai, London (leave empty if direct)"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={formData.transitCountries}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                <Calendar size={16} className="text-slate-400" /> Start Date
              </label>
              <input
                type="date"
                name="travelDateStart"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={formData.travelDateStart}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
                <Calendar size={16} className="text-slate-400" /> End Date
              </label>
              <input
                type="date"
                name="travelDateEnd"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                value={formData.travelDateEnd}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
              <Wallet size={16} className="text-slate-400" /> Budget Range
            </label>
            <input
              type="text"
              name="budget"
              required
              placeholder="e.g. $2000 USD, Budget Backpacker, Luxury"
              className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={formData.budget}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg shadow-blue-500/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
              isLoading 
                ? 'bg-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
            }`}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Risks...
              </span>
            ) : (
              'Generate Advisory Report'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TravelForm;
