import React from 'react';
import { useEco } from '../context/EcoContext';
import DashboardCards from '../components/DashboardCards';
import Charts from '../components/Charts';
import { Car, Zap, Utensils, Trash2, ArrowRight, Calculator, Lightbulb } from 'lucide-react';

export default function Dashboard() {
  const { currentFootprint, setActivePage } = useEco();

  if (!currentFootprint) {
    return (
      <div className="mx-auto max-w-md text-center py-20 px-4 space-y-6 animate-fade-in">
        <div className="rounded-full bg-accent-light p-6 w-24 h-24 flex items-center justify-center mx-auto text-primary">
          <Calculator className="h-10 w-10 animate-bounce" />
        </div>
        <h1 className="text-2xl font-bold text-text-dark font-display">No Calculation Found</h1>
        <p className="text-sm text-text-muted">
          Please run a footprint calculation first to generate your dynamic dashboard metrics.
        </p>
        <button
          onClick={() => setActivePage('calculator')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 shadow-sm cursor-pointer focus:outline-none"
        >
          <span>Open Calculator</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  // Categories metadata for the 4 emission cards
  const emissionCategories = [
    {
      id: 'transport',
      name: 'Transportation',
      value: currentFootprint.transport,
      icon: Car,
      color: 'text-blue-500 border-blue-100 bg-blue-50/20 dark:bg-blue-950/10 dark:border-blue-900/40',
      badge: currentFootprint.transport < 1000 ? 'Low Impact' : currentFootprint.transport < 2500 ? 'Medium Impact' : 'High Impact',
      badgeColor: currentFootprint.transport < 1000 ? 'bg-green-100 text-primary' : currentFootprint.transport < 2500 ? 'bg-orange-100 text-orange-700' : 'bg-red-105 text-red-700'
    },
    {
      id: 'electricity',
      name: 'Grid Electricity',
      value: currentFootprint.electricity,
      icon: Zap,
      color: 'text-amber-500 border-amber-100 bg-amber-50/20 dark:bg-amber-950/10 dark:border-amber-900/40',
      badge: currentFootprint.electricity < 800 ? 'Low Impact' : currentFootprint.electricity < 2000 ? 'Medium Impact' : 'High Impact',
      badgeColor: currentFootprint.electricity < 800 ? 'bg-green-100 text-primary' : currentFootprint.electricity < 2000 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
    },
    {
      id: 'food',
      name: 'Diet & Food Habits',
      value: currentFootprint.food,
      icon: Utensils,
      color: 'text-red-500 border-red-100 bg-red-50/20 dark:bg-red-950/10 dark:border-red-900/40',
      badge: currentFootprint.food < 400 ? 'Eco Friendly' : currentFootprint.food < 700 ? 'Moderate' : 'Heavy Impact',
      badgeColor: currentFootprint.food < 400 ? 'bg-green-100 text-primary' : currentFootprint.food < 700 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
    },
    {
      id: 'waste',
      name: 'Plastic & Waste',
      value: currentFootprint.waste,
      icon: Trash2,
      color: 'text-purple-500 border-purple-100 bg-purple-50/20 dark:bg-purple-950/10 dark:border-purple-900/40',
      badge: currentFootprint.waste < 150 ? 'Minimalist' : currentFootprint.waste < 400 ? 'Standard' : 'Heavy Waste',
      badgeColor: currentFootprint.waste < 150 ? 'bg-green-100 text-primary' : currentFootprint.waste < 400 ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      
      {/* Dashboard Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
            Eco Dashboard
          </h1>
          <p className="text-sm text-text-muted">
            Track, analyze, and offset your carbon footprints relative to environmental targets.
          </p>
        </div>
        
        {/* Navigation Action to recommendations */}
        <button
          onClick={() => setActivePage('tips')}
          className="flex items-center gap-2 text-xs font-bold text-primary bg-accent-light px-4 py-2.5 rounded-xl border border-primary/10 hover:bg-primary/10 transition-colors shadow-sm focus:outline-none cursor-pointer"
        >
          <Lightbulb className="h-4 w-4" />
          <span>See Actions & Tips</span>
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      {/* Main Core Summary Cards Grid */}
      <DashboardCards />

      {/* 4 Category Emission breakdown cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-text-dark font-display">Annual Category Breakdown</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {emissionCategories.map((cat) => {
            const Icon = cat.icon;
            const percentage = currentFootprint.total > 0 ? (cat.value / currentFootprint.total) * 100 : 0;
            return (
              <div 
                key={cat.id} 
                className="rounded-card border border-border-light bg-card-light p-5 shadow-sm space-y-4 hover-card"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-xl border ${cat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${cat.badgeColor}`}>
                    {cat.badge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-text-muted block">{cat.name}</span>
                  <div className="text-xl font-black text-text-dark">
                    {cat.value.toLocaleString()} <span className="text-xs font-normal text-text-muted">kg CO₂</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-text-muted">
                    <span>Category Weight</span>
                    <span>{percentage.toFixed(0)}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-bg-light rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recharts Analytics Panel */}
      <div className="space-y-4 pt-2">
        <h2 className="text-lg font-bold text-text-dark font-display">Carbon Reduction Analytics</h2>
        <Charts />
      </div>

    </div>
  );
}
