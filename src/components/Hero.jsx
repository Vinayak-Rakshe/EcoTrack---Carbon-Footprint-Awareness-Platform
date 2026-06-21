import React from 'react';
import { useEco } from '../context/EcoContext';
import { ArrowRight, Leaf, Sparkles, ShieldCheck, TrendingDown } from 'lucide-react';

export default function Hero() {
  const { setActivePage } = useEco();

  return (
    <div className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Decorative Forest Glow Elements */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-100/30 to-green-100/30 dark:from-emerald-950/5 dark:to-green-950/5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Glassmorphic/Modern Hero Content Panel */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent-light dark:bg-accent-light/10 px-3 py-1.5 text-xs font-semibold text-primary border border-primary/10">
              <Sparkles className="h-3.5 w-3.5 text-primary animate-spin" />
              <span>Join 2,490+ Eco Advocates today</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-text-dark sm:text-5xl md:text-6xl font-display">
              Track your carbon footprint.{' '}
              <span className="block text-primary">
                Build a greener future.
              </span>
            </h1>

            <p className="text-base text-text-muted sm:text-lg leading-relaxed">
              EcoTrack is a modern carbon footprint awareness platform. Calculate your emissions, discover personalized recommendations, complete ecological challenges, and log your journey toward environmental balance.
            </p>

            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActivePage('calculator')}
                className="flex items-center justify-center gap-2 rounded-button bg-primary hover:bg-primary-hover text-white px-6 py-3.5 text-base font-semibold transition-all hover:scale-103 shadow-md hover:shadow-primary/10 cursor-pointer focus:outline-none"
              >
                <span>Calculate Your Footprint</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => setActivePage('learn')}
                className="flex items-center justify-center gap-2 rounded-button border border-border-light bg-card-light/60 text-text-dark hover:bg-bg-light/80 px-6 py-3.5 text-base font-semibold transition-all shadow-sm cursor-pointer focus:outline-none"
              >
                <span>Learn Methodology</span>
              </button>
            </div>
          </div>

          {/* Graphic Side with Glassmorphism only in Hero */}
          <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer green circle decoration */}
              <div className="absolute -inset-4 rounded-full bg-primary/10 blur-2xl dark:bg-primary/5" />
              
              {/* Main Graphic Container using Glassmorphism */}
              <div className="relative rounded-card glass-panel-light dark:glass-panel-dark p-8 shadow-eco">
                
                {/* Floating Leaf Icon Badge */}
                <div className="absolute -top-6 -right-6 rounded-2xl bg-gradient-to-br from-secondary to-primary p-4 text-white shadow-lg shadow-primary/20 animate-float">
                  <Leaf className="h-8 w-8" />
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-text-dark font-display">
                    Annual Target Benchmarks
                  </h3>
                  
                  {/* Stats Progress Bar 1 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-text-muted">
                      <span>Global Individual Average</span>
                      <span className="font-bold text-text-dark">4.5 Tons CO₂/yr</span>
                    </div>
                    <div className="h-2 rounded-full bg-border-light dark:bg-border-light/10 overflow-hidden">
                      <div className="h-full w-full rounded-full bg-amber-500" />
                    </div>
                  </div>

                  {/* Stats Progress Bar 2 */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold text-primary">
                      <span>IPCC Reduction Target</span>
                      <span className="font-bold">2.0 Tons CO₂/yr</span>
                    </div>
                    <div className="h-2 rounded-full bg-border-light dark:bg-border-light/10 overflow-hidden">
                      <div className="h-full w-[44%] rounded-full bg-primary" />
                    </div>
                  </div>

                  {/* EPA/Target Badges */}
                  <div className="border-t border-border-light/60 pt-6 grid grid-cols-2 gap-4">
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-text-dark">EPA Validated</h4>
                        <p className="text-[10px] text-text-muted">Standard factors</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <TrendingDown className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-text-dark">Reduction Plan</h4>
                        <p className="text-[10px] text-text-muted">Dynamic advice</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
