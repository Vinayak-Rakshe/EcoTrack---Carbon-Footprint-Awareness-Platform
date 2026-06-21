import React, { useState } from 'react';
import { useEco } from '../context/EcoContext';
import { Calendar, Trash2, ArrowLeft, RefreshCw, BarChart, Award, ShieldAlert, Leaf } from 'lucide-react';
import { getEcoStatusBadge } from '../services/carbonCalculator';

export default function History() {
  const { history, clearHistory, setActivePage } = useEco();
  const [showConfirm, setShowConfirm] = useState(false);

  // Computations for history stats
  const totalLogs = history ? history.length : 0;
  
  const averageFootprint = history && history.length > 0
    ? Math.round(history.reduce((acc, curr) => acc + curr.total, 0) / history.length)
    : 0;

  const bestFootprint = history && history.length > 0
    ? Math.min(...history.map(h => h.total))
    : 0;

  const handleClear = () => {
    clearHistory();
    setShowConfirm(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-fade-in">
      
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1.5 text-center sm:text-left">
          <h1 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
            Calculation History
          </h1>
          <p className="text-sm text-text-muted">
            Review your historical calculations and track changes in emissions over time.
          </p>
        </div>

        {/* Clear History Trigger */}
        {totalLogs > 0 && (
          <div className="relative shrink-0">
            {showConfirm ? (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 p-2 rounded-xl text-xs z-10 animate-fade-in">
                <span className="font-bold text-red-700">Are you sure?</span>
                <button
                  onClick={handleClear}
                  className="bg-red-650 hover:bg-red-700 text-white font-bold px-2 py-1 rounded cursor-pointer"
                >
                  Yes, Clear
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="bg-gray-200 hover:bg-gray-300 text-text-dark font-bold px-2 py-1 rounded cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowConfirm(true)}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2.5 text-xs font-bold transition-all cursor-pointer focus:outline-none"
              >
                <Trash2 className="h-4 w-4" />
                <span>Clear All Logs</span>
              </button>
            )}
          </div>
        )}
      </div>

      {totalLogs === 0 ? (
        <div className="rounded-card border border-border-light bg-card-light p-12 text-center space-y-6 shadow-sm max-w-md mx-auto">
          <div className="rounded-full bg-accent-light p-5 w-20 h-20 flex items-center justify-center mx-auto text-primary">
            <RefreshCw className="h-8 w-8 animate-spin" />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-text-dark text-lg font-display">History Empty</h3>
            <p className="text-sm text-text-muted">
              You haven't logged any carbon footprints yet. Make a calculation to construct your log graph.
            </p>
          </div>
          <button
            onClick={() => setActivePage('calculator')}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold py-3 px-6 shadow-sm mx-auto cursor-pointer focus:outline-none"
          >
            <span>Log Footprint Now</span>
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          
          {/* History Statistics Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Logged Entries</span>
                <div className="text-2xl font-black text-text-dark font-display">{totalLogs} Entries</div>
                <p className="text-[10px] text-text-muted mt-1">Calculations saved locally.</p>
              </div>
              <div className="bg-bg-light p-3 rounded-xl border border-border-light text-text-dark">
                <Calendar className="h-5 w-5" />
              </div>
            </div>

            <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Average Footprint</span>
                <div className="text-2xl font-black text-text-dark font-display">
                  {(averageFootprint / 1000).toFixed(2)} <span className="text-xs font-semibold text-text-muted">Tons</span>
                </div>
                <p className="text-[10px] text-text-muted mt-1">{averageFootprint.toLocaleString()} kg CO₂ average.</p>
              </div>
              <div className="bg-amber-50 dark:bg-amber-950/20 p-3 rounded-xl text-amber-500">
                <BarChart className="h-5 w-5" />
              </div>
            </div>

            <div className="rounded-card border border-border-light bg-card-light p-6 flex items-center justify-between shadow-sm hover-card">
              <div>
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">Best Carbon Target</span>
                <div className="text-2xl font-black text-primary font-display">
                  {(bestFootprint / 1000).toFixed(2)} <span className="text-xs font-semibold text-text-muted">Tons</span>
                </div>
                <p className="text-[10px] text-text-muted mt-1">Your lowest logged emission.</p>
              </div>
              <div className="bg-accent-light p-3 rounded-xl text-primary">
                <Leaf className="h-5 w-5" />
              </div>
            </div>

          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block rounded-card border border-border-light bg-card-light overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-bg-light text-[10px] font-bold uppercase tracking-wider text-text-muted border-b border-border-light">
                  <th className="py-4 px-6">Timestamp</th>
                  <th className="py-4 px-6 text-center">Transport</th>
                  <th className="py-4 px-6 text-center">Electricity</th>
                  <th className="py-4 px-6 text-center">Food Habit</th>
                  <th className="py-4 px-6 text-center">Plastic Waste</th>
                  <th className="py-4 px-6">Total Emissions</th>
                  <th className="py-4 px-6">Eco Badge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light text-xs font-semibold text-text-dark">
                {history.map((entry) => {
                  const dateLabel = new Date(entry.timestamp).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  });
                  const badge = getEcoStatusBadge(entry.total);
                  return (
                    <tr key={entry.id} className="hover:bg-bg-light/40 transition-colors">
                      <td className="py-4 px-6 text-text-muted font-normal">{dateLabel}</td>
                      <td className="py-4 px-6 text-center text-blue-500">{entry.transport.toLocaleString()} kg</td>
                      <td className="py-4 px-6 text-center text-amber-500">{entry.electricity.toLocaleString()} kg</td>
                      <td className="py-4 px-6 text-center text-red-500">{entry.food.toLocaleString()} kg</td>
                      <td className="py-4 px-6 text-center text-purple-500">{entry.waste.toLocaleString()} kg</td>
                      <td className="py-4 px-6">
                        <span className="font-extrabold text-sm">{(entry.total / 1000).toFixed(2)}</span> Tons{' '}
                        <span className="text-[10px] text-text-muted font-normal">({entry.total.toLocaleString()} kg)</span>
                      </td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1.5 rounded-full font-bold text-[9px] uppercase tracking-wider block text-center ${badge.color}`}>
                          {badge.name}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card Layout */}
          <div className="md:hidden space-y-4">
            <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">Calculation Details</h3>
            {history.map((entry) => {
              const dateLabel = new Date(entry.timestamp).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              });
              const badge = getEcoStatusBadge(entry.total);
              return (
                <div 
                  key={entry.id} 
                  className="rounded-card border border-border-light bg-card-light p-5 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between border-b border-border-light pb-2">
                    <span className="text-[10px] text-text-muted font-semibold">{dateLabel}</span>
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[8px] uppercase tracking-wider ${badge.color}`}>
                      {badge.name}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xs text-text-muted font-semibold">Total Carbon Output:</span>
                    <div className="text-right">
                      <span className="text-lg font-black text-text-dark font-display">{(entry.total / 1000).toFixed(2)} Tons</span>
                      <p className="text-[10px] text-text-muted">{entry.total.toLocaleString()} kg CO₂/yr</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px] bg-bg-light p-3 rounded-xl border border-border-light/50 font-bold">
                    <div className="flex justify-between">
                      <span className="text-text-muted">Transport:</span>
                      <span className="text-blue-500">{entry.transport.toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Grid Power:</span>
                      <span className="text-amber-500">{entry.electricity.toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Diet Habits:</span>
                      <span className="text-red-500">{entry.food.toLocaleString()} kg</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Waste:</span>
                      <span className="text-purple-500">{entry.waste.toLocaleString()} kg</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
