import React from 'react';
import { Leaf, Mail, Globe, Shield } from 'lucide-react';
import { useEco } from '../context/EcoContext';

export default function Footer() {
  const { setActivePage } = useEco();

  return (
    <footer className="w-full bg-card-light border-t border-border-light transition-colors duration-350 pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-border-light">
          
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-primary p-1.5 text-white">
                <Leaf className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-primary">EcoTrack</span>
            </div>
            <p className="text-sm text-text-muted max-w-sm">
              An interactive carbon footprint awareness and tracking platform built to help individuals measure, analyze, and systematically reduce their greenhouse gas emissions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-text-dark">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'home', name: 'Home' },
                { id: 'calculator', name: 'Carbon Calculator' },
                { id: 'dashboard', name: 'Eco Dashboard' },
                { id: 'tips', name: 'Action Tips' },
                { id: 'learn', name: 'Educational Hub' }
              ].map(link => (
                <li key={link.id}>
                  <button 
                    onClick={() => setActivePage(link.id)}
                    className="text-text-muted hover:text-primary transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Environmental Reference */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-text-dark">IPCC Benchmarks</h4>
            <p className="text-xs text-text-muted leading-relaxed">
              To keep global warming under 1.5°C, the IPCC recommends reducing individual emissions to <strong>2.0 Tons (2,000 kg) CO₂/year</strong> by 2030. Currently, the average is 4.5 Tons.
            </p>
          </div>

        </div>

        {/* Bottom copyright and disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex items-center gap-1.5">
            <span>&copy; {new Date().getFullYear()} EcoTrack. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Use</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
