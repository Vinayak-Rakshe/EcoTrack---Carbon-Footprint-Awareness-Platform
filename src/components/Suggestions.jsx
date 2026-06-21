import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { Car, Zap, Utensils, Trash2, CheckCircle2, Circle, Star, Trophy, Sparkles } from 'lucide-react';

export default function Suggestions() {
  const { suggestions, toggleRecommendation } = useEco();
  const [activeFilter, setActiveFilter] = useState('all');

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'transport': return <Car className="h-5 w-5 text-blue-500" />;
      case 'electricity': return <Zap className="h-5 w-5 text-amber-500" />;
      case 'food': return <Utensils className="h-5 w-5 text-red-500" />;
      case 'waste': return <Trash2 className="h-5 w-5 text-purple-500" />;
      default: return <CheckCircle2 className="h-5 w-5 text-primary" />;
    }
  };

  const getPriorityBadge = (impact) => {
    switch (impact) {
      case 'High':
        return {
          text: 'High Priority',
          color: 'bg-red-50 text-red-750 border-red-200 dark:bg-red-950/20 dark:text-red-300 dark:border-red-900/40'
        };
      case 'Medium':
        return {
          text: 'Medium Priority',
          color: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/20 dark:text-orange-300 dark:border-orange-900/40'
        };
      case 'Low':
        return {
          text: 'Low Priority',
          color: 'bg-green-50 text-primary border-green-200 dark:bg-green-950/20 dark:text-green-300 dark:border-green-900/40'
        };
      default:
        return {
          text: 'Standard',
          color: 'bg-gray-50 text-text-muted border-border-light'
        };
    }
  };

  // Helper to map potential CO2 savings
  const getCo2Savings = (id) => {
    const savingsMap = {
      'transport-carpool': '450 kg',
      'transport-bike': '320 kg',
      'energy-led': '120 kg',
      'energy-thermostat': '180 kg',
      'energy-unplug': '45 kg',
      'food-meatless': '240 kg',
      'food-local': '95 kg',
      'waste-reusable': '70 kg',
      'waste-compost': '110 kg'
    };
    return savingsMap[id] || '80 kg';
  };

  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="rounded-card border border-border-light bg-card-light p-8 text-center space-y-4 shadow-sm">
        <Trophy className="h-12 w-12 text-primary/60 mx-auto animate-float" />
        <h3 className="font-bold text-text-dark font-display">No Recommendations Generated</h3>
        <p className="text-sm text-text-muted max-w-sm mx-auto">
          Please complete your footprint calculation first! EcoTrack will analyze your results and generate tailored actions.
        </p>
      </div>
    );
  }

  // Filter logic
  const filteredSuggestions = suggestions.filter(
    s => activeFilter === 'all' || s.category === activeFilter
  );

  return (
    <div className="space-y-6">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pb-2">
        {[
          { id: 'all', label: 'All recommendations' },
          { id: 'transport', label: 'Travel & Transport' },
          { id: 'electricity', label: 'Electricity & Utility' },
          { id: 'food', label: 'Diet & Food' },
          { id: 'waste', label: 'Plastic & Waste' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer focus:outline-none ${
              activeFilter === tab.id
                ? 'bg-primary border-primary text-white shadow-sm'
                : 'bg-card-light border-border-light text-text-muted hover:text-text-dark hover:bg-bg-light'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        <h2 className="text-xl font-bold text-text-dark font-display flex items-center gap-2">
          <Star className="h-5 w-5 text-primary fill-current" />
          Personalized Actions For You
        </h2>
        <p className="text-xs text-text-muted">Targeting your highest consumption sources. Complete recommendations to earn points and improve your score.</p>
      </div>

      {filteredSuggestions.length === 0 ? (
        <div className="rounded-card border border-border-light bg-card-light p-10 text-center text-sm text-text-muted">
          No recommendations found for this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSuggestions.map((sug) => {
            const badge = getPriorityBadge(sug.impact);
            const co2Save = getCo2Savings(sug.id);
            return (
              <div
                key={sug.id}
                onClick={() => toggleRecommendation(sug.id)}
                className={`group flex flex-col justify-between rounded-card border-2 p-5 cursor-pointer select-none transition-all hover-card ${
                  sug.completed
                    ? 'border-primary bg-accent-light/10'
                    : 'border-border-light bg-card-light'
                }`}
              >
                <div className="space-y-4">
                  {/* Header: Icon + Priority Badge + Checkbox */}
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-center gap-2">
                      <div className="rounded-xl bg-bg-light border border-border-light p-2 shrink-0">
                        {getCategoryIcon(sug.category)}
                      </div>
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badge.color} shrink-0`}>
                        {badge.text}
                      </span>
                    </div>
                    
                    {/* Completed Toggle */}
                    <div className="shrink-0 transition-transform group-hover:scale-115">
                      {sug.completed ? (
                        <CheckCircle2 className="h-6 w-6 text-primary fill-accent-light" />
                      ) : (
                        <Circle className="h-6 w-6 text-border-light dark:text-border-light/20 hover:text-primary" />
                      )}
                    </div>
                  </div>
  
                  {/* Details */}
                  <div className="space-y-2">
                    <h4 className={`text-sm font-bold leading-tight group-hover:text-primary transition-colors font-display ${
                      sug.completed ? 'text-text-muted line-through' : 'text-text-dark'
                    }`}>
                      {sug.action}
                    </h4>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {sug.details}
                    </p>
                  </div>
                </div>
  
                {/* Footer: Potential Savings + Rewards */}
                <div className="border-t border-border-light/60 mt-4 pt-3.5 space-y-2 text-xs">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-text-muted">Est. CO₂ Savings:</span>
                    <span className="text-primary font-bold">~{co2Save} / year</span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-bold border-t border-dashed border-border-light/40 pt-2 text-text-muted">
                    <span>Points: <span className="text-text-dark">+{sug.points} pts</span></span>
                    <span className="text-primary uppercase tracking-wider flex items-center gap-0.5">
                      <Sparkles className="h-3 w-3" /> +{sug.ecoScoreReward}% Score
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
