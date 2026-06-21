import React from 'react';
import { Award, Zap, Car, Utensils, Trash2, Leaf, CheckCircle2, ChevronRight } from 'lucide-react';

export default function ChallengeCard({ challenge, onJoin, onComplete }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'transport': return <Car className="h-5 w-5 text-blue-500" />;
      case 'electricity': return <Zap className="h-5 w-5 text-amber-500" />;
      case 'food': return <Utensils className="h-5 w-5 text-red-500" />;
      case 'waste': return <Trash2 className="h-5 w-5 text-purple-500" />;
      default: return <Leaf className="h-5 w-5 text-green-500" />;
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-300';
      case 'Medium': return 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-300';
      case 'Hard': return 'bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-300';
      default: return 'bg-gray-50 text-gray-700 dark:bg-zinc-800 dark:text-zinc-300';
    }
  };

  return (
    <div className={`relative flex flex-col justify-between rounded-card border p-6 shadow-sm hover-card ${
      challenge.completed 
        ? 'bg-emerald-50/10 dark:bg-emerald-950/5 border-emerald-500/30' 
        : 'bg-card-light border-border-light'
    }`}>
      
      {/* Complete Banner */}
      {challenge.completed && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-primary text-white px-2 py-0.5 rounded-full text-[10px] font-bold shadow-sm">
          <CheckCircle2 className="h-3 w-3" />
          <span>Completed</span>
        </div>
      )}

      <div className="space-y-4">
        {/* Card Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-bg-light border border-border-light p-2.5">
            {getCategoryIcon(challenge.category)}
          </div>
          <div>
            <h3 className="text-sm font-bold text-text-dark font-display">{challenge.title}</h3>
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
              {challenge.category}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <p className="text-xs text-text-muted leading-relaxed min-h-[36px]">
          {challenge.description}
        </p>

        {/* Difficulty and Reward Row */}
        <div className="flex gap-2">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${getDifficultyColor(challenge.difficulty)}`}>
            {challenge.difficulty}
          </span>
          <span className="text-[10px] font-bold uppercase tracking-wider bg-accent-light text-primary px-2 py-0.5 rounded-full border border-primary/10">
            +{challenge.points} Points
          </span>
        </div>
      </div>

      {/* Button Controls */}
      <div className="border-t border-border-light/60 mt-5 pt-4">
        {challenge.completed ? (
          <div className="text-center text-xs font-bold text-primary">
            ✓ Rewards Credited
          </div>
        ) : challenge.joined ? (
          <button
            onClick={() => onComplete(challenge.id)}
            className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold py-2.5 px-4 transition-all shadow-md shadow-primary/10 cursor-pointer focus:outline-none"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Mark as Completed</span>
          </button>
        ) : (
          <button
            onClick={() => onJoin(challenge.id)}
            className="w-full flex items-center justify-center gap-1 rounded-xl border border-primary hover:bg-accent-light text-primary text-xs font-bold py-2.5 px-4 transition-all shadow-sm cursor-pointer focus:outline-none"
          >
            <span>Accept Challenge</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>

    </div>
  );
}
