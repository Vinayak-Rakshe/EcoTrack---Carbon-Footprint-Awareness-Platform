import React, { useState, useEffect } from 'react';
import { useEco } from '../context/EcoContext';
import { calculateEmissions, calculateTreesNeeded, getEcoStatusBadge, CALCULATOR_DEFAULTS } from '../services/carbonCalculator';
import { Car, Zap, Utensils, Trash2, Award, ArrowRight, ArrowLeft, Save, RotateCcw } from 'lucide-react';

export default function CarbonCalculator() {
  const { currentFootprint, logCalculation, setActivePage } = useEco();

  // Current stepper step (1: Transport, 2: Electricity, 3: Diet, 4: Waste)
  const [step, setStep] = useState(1);

  // Form states initialized with existing data if present, or defaults
  const [transportKm, setTransportKm] = useState(
    currentFootprint?.inputs?.transportKm ?? CALCULATOR_DEFAULTS.transportKm
  );
  const [electricityUnits, setElectricityUnits] = useState(
    currentFootprint?.inputs?.electricityUnits ?? CALCULATOR_DEFAULTS.electricityKwh
  );
  const [dietType, setDietType] = useState(
    currentFootprint?.inputs?.dietType ?? CALCULATOR_DEFAULTS.dietType
  );
  const [plasticUsage, setPlasticUsage] = useState(
    currentFootprint?.inputs?.plasticUsage ?? CALCULATOR_DEFAULTS.plasticKg
  );

  // Live output calculations state
  const [liveTotals, setLiveTotals] = useState({
    transport: 0,
    electricity: 0,
    food: 0,
    waste: 0,
    total: 0
  });

  // Re-run emission calculation when inputs change
  useEffect(() => {
    const computed = calculateEmissions(transportKm, electricityUnits, dietType, plasticUsage);
    setLiveTotals(computed);
  }, [transportKm, electricityUnits, dietType, plasticUsage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    logCalculation({
      transportKm,
      electricityUnits,
      dietType,
      plasticUsage
    });
    // Redirect to dashboard to see charts
    setActivePage('dashboard');
  };

  const handleReset = () => {
    setTransportKm(CALCULATOR_DEFAULTS.transportKm);
    setElectricityUnits(CALCULATOR_DEFAULTS.electricityKwh);
    setDietType(CALCULATOR_DEFAULTS.dietType);
    setPlasticUsage(CALCULATOR_DEFAULTS.plasticKg);
    setStep(1);
  };

  const treesOffset = calculateTreesNeeded(liveTotals.total);
  const ecoBadge = getEcoStatusBadge(liveTotals.total);

  // Navigation handlers
  const nextStep = () => setStep((prev) => Math.min(prev + 1, 4));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative pb-16">
      
      {/* Mobile Sticky Stepper Header */}
      <div className="lg:hidden col-span-1 bg-card-light/95 backdrop-blur border border-border-light rounded-2xl p-4 sticky top-16 z-30 shadow-sm flex items-center justify-between">
        <span className="text-xs font-bold text-text-muted">Form Progress</span>
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`h-2.5 w-6 rounded-full transition-colors ${
                s <= step ? 'bg-primary' : 'bg-border-light'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Form Wizard Section */}
      <div className="lg:col-span-7 bg-card-light border border-border-light rounded-card p-6 lg:p-8 shadow-eco space-y-8 animate-fade-in">
        
        {/* Stepper Titles for Desktop */}
        <div className="hidden lg:flex items-center justify-between pb-4 border-b border-border-light">
          {[
            { id: 1, name: 'Travel', icon: Car },
            { id: 2, name: 'Electricity', icon: Zap },
            { id: 3, name: 'Diet/Food', icon: Utensils },
            { id: 4, name: 'Household Waste', icon: Trash2 }
          ].map((s) => {
            const Icon = s.icon;
            return (
              <div 
                key={s.id} 
                className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                  step === s.id 
                    ? 'text-primary' 
                    : s.id < step 
                      ? 'text-primary/70' 
                      : 'text-text-muted'
                }`}
              >
                <span className={`p-1.5 rounded-lg ${
                  step === s.id 
                    ? 'bg-primary text-white shadow-sm' 
                    : s.id < step 
                      ? 'bg-accent-light text-primary' 
                      : 'bg-bg-light text-text-muted'
                }`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span>{s.name}</span>
                {s.id < 4 && <span className="text-text-muted/40 font-normal">/</span>}
              </div>
            );
          })}
        </div>

        {/* Form Body based on Step */}
        <div className="space-y-6">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-text-dark font-display">Step 1: Daily Transportation</h2>
                <p className="text-xs text-text-muted">Estimate emissions generated from your vehicle mileage.</p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-text-dark flex items-center gap-2">
                    Daily Distance Travelled
                  </label>
                  <span className="text-sm font-bold text-primary">
                    {transportKm} <span className="text-xs font-normal text-text-muted">km/day</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="200"
                  step="5"
                  value={transportKm}
                  onChange={(e) => setTransportKm(Number(e.target.value))}
                  className="w-full h-2 bg-border-light dark:bg-border-light/20 rounded-lg appearance-none cursor-pointer accent-primary focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-text-muted">
                  <span>0 km (No travel)</span>
                  <span>100 km (Commuter)</span>
                  <span>200 km (Heavy driving)</span>
                </div>
                <p className="text-xs text-text-muted italic bg-bg-light p-3.5 rounded-xl border border-border-light">
                  Includes daily commutes, weekend driving, and grocery trips. Factors assume a standard combustion engine vehicle.
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-text-dark font-display">Step 2: Electricity Usage</h2>
                <p className="text-xs text-text-muted">Estimate emissions generated by lighting and heating your home.</p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-text-dark">
                    Monthly Household Consumption
                  </label>
                  <span className="text-sm font-bold text-amber-600 dark:text-amber-400">
                    {electricityUnits} <span className="text-xs font-normal text-text-muted">kWh/month</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  step="20"
                  value={electricityUnits}
                  onChange={(e) => setElectricityUnits(Number(e.target.value))}
                  className="w-full h-2 bg-border-light dark:bg-border-light/20 rounded-lg appearance-none cursor-pointer accent-amber-500 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-text-muted">
                  <span>0 kWh (Off-grid)</span>
                  <span>500 kWh (Medium home)</span>
                  <span>1000 kWh (Large family)</span>
                </div>
                <p className="text-xs text-text-muted italic bg-bg-light p-3.5 rounded-xl border border-border-light">
                  You can check your utility bill for accurate consumption. Factors assume average fossil-fuel reliance on the grid.
                </p>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-text-dark font-display">Step 3: Primary Food Habits</h2>
                <p className="text-xs text-text-muted">Agricultural outputs play a significant role in individual carbon ratios.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { id: 'vegan', name: 'Vegan', desc: 'No animal products (300kg CO₂/yr)', color: 'text-emerald-600 bg-emerald-50/20' },
                  { id: 'vegetarian', name: 'Vegetarian', desc: 'No meat, includes dairy (400kg CO₂/yr)', color: 'text-green-600 bg-green-50/20' },
                  { id: 'flexitarian', name: 'Flexitarian', desc: 'Low meat/poultry diet (600kg CO₂/yr)', color: 'text-blue-600 bg-blue-50/20' },
                  { id: 'meatHeavy', name: 'Meat Lover', desc: 'Frequent red meat / poultry (900kg CO₂/yr)', color: 'text-red-650 bg-red-50/20' }
                ].map((diet) => (
                  <label 
                    key={diet.id}
                    className={`relative flex flex-col p-4 rounded-xl border-2 cursor-pointer transition-all hover:scale-101 shadow-sm ${
                      dietType === diet.id 
                        ? 'border-primary bg-accent-light' 
                        : 'border-border-light bg-card-light'
                    }`}
                  >
                    <input
                      type="radio"
                      name="dietType"
                      value={diet.id}
                      checked={dietType === diet.id}
                      onChange={() => setDietType(diet.id)}
                      className="sr-only"
                    />
                    <span className="text-sm font-bold text-text-dark">{diet.name}</span>
                    <span className="text-xs text-text-muted mt-1.5">{diet.desc}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-text-dark font-display">Step 4: Plastic Waste</h2>
                <p className="text-xs text-text-muted">Landfill degradation and plastic manufacturing hold carbon consequences.</p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold text-text-dark">
                    Weekly Non-Recyclable Plastics
                  </label>
                  <span className="text-sm font-bold text-purple-600 dark:text-purple-400">
                    {plasticUsage} <span className="text-xs font-normal text-text-muted">kg/week</span>
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={plasticUsage}
                  onChange={(e) => setPlasticUsage(Number(e.target.value))}
                  className="w-full h-2 bg-border-light dark:bg-border-light/20 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-text-muted">
                  <span>0 kg (Zero single-use)</span>
                  <span>15 kg (Average consumer)</span>
                  <span>30 kg (High usage)</span>
                </div>
                <p className="text-xs text-text-muted italic bg-bg-light p-3.5 rounded-xl border border-border-light">
                  Estimates standard plastic wraps, plastic grocery carrier bags, and plastic single-use water bottles discarded.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex gap-4 border-t border-border-light pt-6">
          {step > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center justify-center gap-2 rounded-xl border border-border-light px-4 py-3 text-sm font-semibold text-text-dark hover:bg-bg-light transition-colors shadow-sm cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-xl border border-border-light px-4 py-3 text-sm font-semibold text-text-muted hover:bg-bg-light transition-colors shadow-sm cursor-pointer ml-auto"
            title="Reset form parameters"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>

          {step < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 shadow-sm cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-6 shadow-md cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Save Footprint</span>
            </button>
          )}
        </div>

      </div>

      {/* Live Preview Panel (Right Side on Desktop, sticky panel bottom/side) */}
      <div className="lg:col-span-5 bg-gradient-to-br from-primary to-secondary text-white rounded-card p-6 lg:p-8 shadow-eco space-y-6 lg:sticky lg:top-20">
        <div className="space-y-1">
          <h3 className="text-xl font-bold tracking-tight font-display">Impact Preview</h3>
          <p className="text-xs text-accent-light/80">Dynamic projections representing your annual carbon output.</p>
        </div>

        {/* Emission Total Box */}
        <div className="bg-white/10 rounded-2xl p-6 border border-white/10 text-center space-y-2">
          <span className="text-[10px] font-bold text-accent-light uppercase tracking-wider block">Estimated Carbon Footprint</span>
          <div className="text-4xl font-extrabold tracking-tight">
            {(liveTotals.total / 1000).toFixed(2)} <span className="text-lg font-medium">Tons</span>
          </div>
          <div className="text-xs text-accent-light font-medium">
            {liveTotals.total.toLocaleString()} kg CO₂/year
          </div>
        </div>

        {/* Breakdown bar gauges */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-accent-light uppercase tracking-wider">Breakdown Projections</h4>
          <div className="space-y-3.5">
            {[
              { name: 'Transportation', value: liveTotals.transport, icon: Car, barColor: 'bg-blue-300' },
              { name: 'Grid Electricity', value: liveTotals.electricity, icon: Zap, barColor: 'bg-amber-300' },
              { name: 'Diet / Food Habits', value: liveTotals.food, icon: Utensils, barColor: 'bg-red-300' },
              { name: 'Household Waste', value: liveTotals.waste, icon: Trash2, barColor: 'bg-purple-300' }
            ].map((cat, i) => {
              const percentage = liveTotals.total > 0 ? (cat.value / liveTotals.total) * 100 : 0;
              return (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="flex items-center gap-1.5 font-semibold text-accent-light">
                      <cat.icon className="h-3.5 w-3.5 shrink-0" />
                      {cat.name}
                    </span>
                    <span className="font-bold">{cat.value.toLocaleString()} kg ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${cat.barColor} rounded-full transition-all duration-300`} 
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Offsets Trees Box */}
        <div className="border-t border-white/20 pt-6 space-y-4">
          <div className="flex items-start gap-3 bg-white/10 rounded-2xl p-4 border border-white/5">
            <Award className="h-6 w-6 text-yellow-300 mt-0.5 shrink-0 animate-bounce" />
            <div>
              <h4 className="text-sm font-bold">Estimated Eco Status</h4>
              <div className="mt-1 text-xs">
                <span className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] ${ecoBadge.color}`}>
                  {ecoBadge.name}
                </span>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-accent-light font-medium bg-black/10 p-3.5 rounded-2xl">
            🌳 growing <span className="font-extrabold text-white text-sm">{treesOffset}</span> trees is required to absorb this amount of carbon annually.
          </div>
        </div>

      </div>

    </div>
  );
}
