import React, { useState, useEffect } from 'react';
import { useEco } from '../context/EcoContext';
import { Leaf, Sun, Moon, Menu, X, Award } from 'lucide-react';

export default function Navbar() {
  const { activePage, setActivePage, points } = useEco();
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Map of nav links (Tips maps to recommendations page)
  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'calculator', label: 'Calculator' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'tips', label: 'Tips' },
    { id: 'history', label: 'History' },
    { id: 'learn', label: 'Learn' }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border-light bg-card-light/80 backdrop-blur-md transition-colors duration-300 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => setActivePage('home')} 
            className="flex items-center gap-2 group cursor-pointer focus:outline-none"
          >
            <div className="rounded-xl bg-primary p-2 text-white transition-transform group-hover:scale-110 shadow-sm">
              <Leaf className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EcoTrack
            </span>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setActivePage(link.id)}
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer py-1.5 px-0.5 relative ${
                  activePage === link.id
                    ? 'text-primary font-semibold'
                    : 'text-text-muted hover:text-text-dark'
                }`}
              >
                {link.label}
                {activePage === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full animate-fade-in" />
                )}
              </button>
            ))}
          </div>

          {/* Action Center (Points Counter + Theme Toggle) */}
          <div className="hidden md:flex items-center gap-4">
            
            {/* Eco Points */}
            <div className="flex items-center gap-1.5 rounded-xl bg-accent-light px-3 py-1.5 border border-primary/10 shadow-sm animate-float">
              <Award className="h-4 w-4 text-primary" />
              <span className="text-sm font-bold text-primary">
                {points} <span className="text-xs font-normal text-text-muted">pts</span>
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="rounded-xl border border-border-light bg-card-light p-2 text-text-dark hover:bg-bg-light transition-colors shadow-sm cursor-pointer focus:outline-none"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center md:hidden gap-2">
            
            {/* Points Indicator Mobile */}
            <div className="flex items-center gap-1 rounded-lg bg-accent-light px-2.5 py-1.5 border border-primary/10">
              <Award className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-bold text-primary">{points} <span className="text-[10px] font-normal">pts</span></span>
            </div>

            {/* Theme toggle mobile */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="rounded-xl border border-border-light bg-card-light p-2 text-text-dark hover:bg-bg-light transition-colors shadow-sm focus:outline-none cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Hamburger button */}
            <button
              onClick={() => setIsOpen(true)}
              className="rounded-xl border border-border-light bg-card-light p-2 text-text-dark hover:bg-bg-light transition-colors shadow-sm focus:outline-none cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div 
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-45 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Mobile Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 z-50 w-64 bg-card-light border-l border-border-light shadow-2xl p-6 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-between ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-primary flex items-center gap-1.5">
              <Leaf className="h-5 w-5" /> EcoTrack
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-xl border border-border-light p-1.5 hover:bg-bg-light cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActivePage(link.id);
                  setIsOpen(false);
                }}
                className={`flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-colors cursor-pointer text-left ${
                  activePage === link.id
                    ? 'bg-accent-light text-primary font-bold'
                    : 'text-text-dark hover:bg-bg-light'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border-light pt-4 text-center">
          <div className="text-[10px] text-text-muted">
            EcoScore Dynamic: {points > 0 ? 'Active' : 'Uncalculated'}
          </div>
        </div>
      </div>
    </nav>
  );
}
