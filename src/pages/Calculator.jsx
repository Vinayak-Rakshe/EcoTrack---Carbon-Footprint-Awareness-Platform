import React from 'react';
import CarbonCalculator from '../components/CarbonCalculator';

export default function Calculator() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
          Carbon Impact Calculator
        </h1>
        <p className="text-sm text-text-muted max-w-2xl">
          Complete the 4-step questionnaire below to measure your travel mileage, utility consumption, diet ratios, and waste outputs.
        </p>
      </div>

      {/* Main Component */}
      <div className="pt-2">
        <CarbonCalculator />
      </div>

    </div>
  );
}
