import React from 'react';
import { useEco } from '../context/EcoContext';
import { calculateTreesNeeded } from '../services/carbonCalculator';
import { Award, Leaf, ShieldAlert, Sparkles, TrendingDown } from 'lucide-react';

export default function DashboardCards() {
  const { currentFootprint, ecoScore } = useEco();
  
  const totalCo2 = currentFootprint ? currentFootprint.total : 0;
  const treesNeeded = calculateTreesNeeded(totalCo2);
  
  // Find highest category emission source
  let highestCategory = 'N/A';
  let highestValue = 0;
  if (currentFootprint) {
    const cats = [
      { name: 'Transport', val: currentFootprint.transport },
      { name: 'Electricity', val: currentFootprint.electricity },
      { name: 'Food Habits', val: currentFootprint.food },
      { name: 'Plastic Waste', val: currentFootprint.waste }
    ];
    cats.sort((a, b) => b.val - a.val);
    highestCategory = cats[0].name;
    highestValue = cats[0].val;
  }

  // Circular progress stroke math for Eco Score
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (ecoScore / 100) * circumference;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      
      {/* Total CO2 Card */}
      <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-eco hover-card">
        <div className="space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Annual Footprint</span>
          <div className="text-3xl font-extrabold text-text-dark font-display">
            {(totalCo2 / 1000).toFixed(2)}{' '}
            <span className="text-sm font-semibold text-text-muted">Tons</span>
          </div>
          <p className="text-[11px] text-text-muted">
            {totalCo2.toLocaleString()} kg CO₂ equivalents
          </p>
        </div>
        <div className="rounded-2xl bg-blue-50 dark:bg-blue-950/30 p-4 text-blue-600 dark:text-blue-400">
          <TrendingDown className="h-6 w-6 animate-pulse" />
        </div>
      </div>

      {/* Trees Needed Card */}
      <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-eco hover-card">
        <div className="space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Trees Required</span>
          <div className="text-3xl font-extrabold text-text-dark font-display">
            {treesNeeded}{' '}
            <span className="text-sm font-semibold text-text-muted">Trees</span>
          </div>
          <p className="text-[11px] text-text-muted">
            Based on ~22kg absorb rate/year
          </p>
        </div>
        <div className="rounded-2xl bg-accent-light p-4 text-primary">
          <Leaf className="h-6 w-6" />
        </div>
      </div>

      {/* Biggest Contributor Card */}
      <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-eco hover-card">
        <div className="space-y-2">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Top Contributor</span>
          <div className="text-2xl font-extrabold text-text-dark font-display tracking-tight leading-tight">
            {highestCategory}
          </div>
          <p className="text-[11px] text-text-muted">
            Emitting {highestValue.toLocaleString()} kg/year
          </p>
        </div>
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/30 p-4 text-red-500">
          <ShieldAlert className="h-6 w-6" />
        </div>
      </div>

      {/* Eco Score Card with Progress Ring */}
      <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-eco hover-card">
        <div className="space-y-1">
          <span className="text-xs font-bold text-text-muted uppercase tracking-wider block">Eco Score</span>
          <div className="text-3xl font-extrabold text-text-dark font-display">
            {ecoScore}{' '}
            <span className="text-sm font-semibold text-text-muted">/ 100</span>
          </div>
          <p className="text-[11px] text-text-muted flex items-center gap-1 font-medium">
            <Sparkles className="h-3 w-3 text-primary" />
            {ecoScore >= 85 ? 'Outstanding status!' : ecoScore >= 70 ? 'Above Average' : 'Needs adjustments'}
          </p>
        </div>
        
        {/* Dynamic Progress Ring */}
        <div className="relative h-20 w-20 flex items-center justify-center shrink-0">
          <svg className="h-full w-full -rotate-90">
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="stroke-border-light dark:stroke-border-light/10 fill-none"
              strokeWidth="6"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              className="stroke-primary fill-none transition-all duration-1000 ease-out"
              strokeWidth="6"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute text-sm font-extrabold text-text-dark">
            {ecoScore}%
          </div>
        </div>

      </div>

    </div>
  );
}
