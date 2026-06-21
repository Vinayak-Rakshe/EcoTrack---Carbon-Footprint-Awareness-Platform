import React from 'react';
import { useEco } from '../context/EcoContext';
import Suggestions from '../components/Suggestions';
import { Award, Leaf, Flame, Sparkles } from 'lucide-react';

export default function Recommendations() {
  const { suggestions } = useEco();

  const getCo2SavingsNumber = (id) => {
    const savingsMap = {
      'transport-carpool': 450,
      'transport-bike': 320,
      'energy-led': 120,
      'energy-thermostat': 180,
      'energy-unplug': 45,
      'food-meatless': 240,
      'food-local': 95,
      'waste-reusable': 70,
      'waste-compost': 110
    };
    return savingsMap[id] || 80;
  };

  const totalActions = suggestions ? suggestions.length : 0;
  const completedActions = suggestions ? suggestions.filter(s => s.completed).length : 0;

  // Calculate carbon saved
  const carbonSavedKg = suggestions 
    ? suggestions.filter(s => s.completed).reduce((acc, curr) => acc + getCo2SavingsNumber(curr.id), 0)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="space-y-1.5 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
            Recommendations
          </h1>
          <p className="text-sm text-text-muted">
            Explore personalized, priority-sorted action items designed to target and offset your carbon output.
          </p>
        </div>
      </div>

      {/* Recommendations Progress Header Banner */}
      {totalActions > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
            <div>
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Carbon Mitigated</span>
              <div className="text-2xl font-black text-primary font-display">
                {carbonSavedKg} <span className="text-xs font-semibold text-text-muted">kg CO₂/yr</span>
              </div>
              <p className="text-[10px] text-text-muted mt-1">Accumulated from completed suggestions.</p>
            </div>
            <div className="bg-accent-light p-3 rounded-xl text-primary">
              <Leaf className="h-5 w-5" />
            </div>
          </div>

          <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
            <div>
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Actions Finished</span>
              <div className="text-2xl font-black text-text-dark font-display">
                {completedActions} <span className="text-xs font-semibold text-text-muted">/ {totalActions}</span>
              </div>
              <p className="text-[10px] text-text-muted mt-1">Click cards to toggle completion.</p>
            </div>
            <div className="bg-orange-50 dark:bg-orange-950/20 p-3 rounded-xl text-orange-600">
              <Flame className="h-5 w-5" />
            </div>
          </div>

          <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
            <div>
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Mitigation Progress</span>
              <div className="text-2xl font-black text-text-dark font-display">
                {totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0}%
              </div>
              <p className="text-[10px] text-text-muted mt-1">Target 100% list compliance.</p>
            </div>
            <div className="bg-emerald-50 dark:bg-emerald-950/20 p-3 rounded-xl text-emerald-600">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>

        </div>
      )}

      {/* suggestions component */}
      <div className="pt-2">
        <Suggestions />
      </div>

    </div>
  );
}
