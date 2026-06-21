import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { useEco } from '../context/EcoContext';
import { 
  Car, Zap, Utensils, Trash2, HelpCircle, AlertTriangle, 
  ChevronRight, Award, Compass, HeartHandshake, Star 
} from 'lucide-react';

const DEFAULT_PLEDGES = [
  { name: 'David Miller', pledge: 'I pledge to walk or ride a bicycle for all trips under 3km.', date: '2026-06-15' },
  { name: 'Sophia Chen', pledge: 'I pledge to eat plant-based meals at least 3 times a week.', date: '2026-06-14' },
  { name: 'Alex Patel', pledge: 'I pledge to swap single-use plastic water bottles for reusable ones.', date: '2026-06-14' },
  { name: 'Emma Wilson', pledge: 'I pledge to unplug idle devices to reduce phantom energy load.', date: '2026-06-12' }
];

export default function Home() {
  const { addPoints } = useEco();
  const [pledges, setPledges] = useState([]);
  const [pledgerName, setPledgerName] = useState('');
  const [selectedPledge, setSelectedPledge] = useState(
    'I pledge to swap single-use plastic water bottles for reusable ones.'
  );
  const [showCelebration, setShowCelebration] = useState(false);
  const [hasPledged, setHasPledged] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('ecotrack_pledges');
    if (saved) {
      setPledges(JSON.parse(saved));
    } else {
      localStorage.setItem('ecotrack_pledges', JSON.stringify(DEFAULT_PLEDGES));
      setPledges(DEFAULT_PLEDGES);
    }

    const checkPledged = localStorage.getItem('ecotrack_has_pledged');
    if (checkPledged) {
      setHasPledged(true);
    }
  }, []);

  const pledgeTemplates = [
    'I pledge to swap single-use plastic water bottles for reusable ones.',
    'I pledge to walk or ride a bicycle for all trips under 5km.',
    'I pledge to eat plant-based meals at least 3 times a week.',
    'I pledge to unplug idle devices to reduce phantom energy load.',
    'I pledge to plant a sapling in my neighborhood this month.'
  ];

  const handlePledgeSubmit = (e) => {
    e.preventDefault();
    if (!pledgerName.trim()) return;

    const newPledge = {
      name: pledgerName.trim(),
      pledge: selectedPledge,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newPledge, ...pledges];
    setPledges(updated);
    localStorage.setItem('ecotrack_pledges', JSON.stringify(updated));
    localStorage.setItem('ecotrack_has_pledged', 'true');
    setHasPledged(true);
    setPledgerName('');
    
    // Reward points for signing pledge
    addPoints(25);
    
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
    }, 3500);
  };

  return (
    <div className="min-h-screen animate-fade-in space-y-12">
      <Hero />

      {/* Main Content Panels */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20 pb-16">
        
        {/* What is a Carbon Footprint? Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex rounded-xl bg-accent-light p-3 text-primary border border-primary/10">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
              What is a Carbon Footprint?
            </h2>
            <p className="text-text-muted leading-relaxed text-sm">
              A carbon footprint is the cumulative volume of greenhouse gases (primarily carbon dioxide and methane) released into the biosphere by our active daily routines. Commuting, household grid power consumption, diet preferences, and plastic wastage all generate emissions.
            </p>
            <div className="border-l-4 border-primary pl-4 py-1.5 italic text-sm text-text-dark bg-bg-light rounded-r-xl pr-4 border-dashed">
              "Global individual averages stand around 4.5 Tons/year. Limiting global warming requires reducing this to 2.0 Tons by 2030."
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { title: 'Transportation', desc: 'Burning fossil fuels in combustion cars and air travel dominates individual carbon scales.', icon: Car, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' },
              { title: 'Home Electricity', desc: 'Reliance on electricity generated from carbon-heavy gas and coal grid operations.', icon: Zap, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
              { title: 'Dietary Choices', desc: 'Livestock farming, packaging, and shipping logistics carry high greenhouse overheads.', icon: Utensils, color: 'text-red-500 bg-red-50 dark:bg-red-950/20' },
              { title: 'Waste Management', desc: 'Decomposing landfill materials and high single-use plastic production release toxins.', icon: Trash2, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/20' }
            ].map((cat, i) => (
              <div key={i} className="rounded-card border border-border-light bg-card-light p-6 space-y-4 hover-card shadow-sm">
                <div className={`rounded-xl p-2.5 w-fit ${cat.color}`}>
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-text-dark font-display">{cat.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Climate Urgency Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 order-last lg:order-first bg-accent-light/30 rounded-card p-6 sm:p-8 border border-primary/10">
            <div className="space-y-6">
              {[
                { title: 'Rising Global Temperatures', desc: 'Excess carbon traps solar heat in the atmosphere, creating weather instability and heat anomalies.', icon: AlertTriangle, bg: 'bg-red-500/10 text-red-500' },
                { title: 'Ecosystem Destabilization', desc: 'Glacial recessions, acidifying oceans, and habitat disruptions threaten biodiversity.', icon: Compass, bg: 'bg-emerald-500/10 text-emerald-500' },
                { title: 'Socioeconomic Crises', desc: 'Agricultural strain, smog, and migration patterns directly impact standard qualities of life.', icon: HeartHandshake, bg: 'bg-blue-500/10 text-blue-500' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-xl shrink-0 ${item.bg}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-text-dark font-display">{item.title}</h3>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex rounded-xl bg-red-50 dark:bg-red-950/20 p-3 text-red-500 border border-red-200/30">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display">
              Why Does It Matter?
            </h2>
            <p className="text-text-muted leading-relaxed text-sm">
              The planet's temperature has reached levels requiring active caution. Scientific consensus underscores the urgency of containing warming under 1.5°C. Compounded individual lifestyles govern over 70% of energy usage. Small shifts yield wide offsets.
            </p>
          </div>
        </div>

        {/* Process Steps Panel */}
        <div className="bg-bg-light border border-border-light rounded-section p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-2xl font-bold text-text-dark font-display">
              How EcoTrack Facilitates Climate Action
            </h2>
            <p className="text-xs text-text-muted max-w-xl mx-auto">
              We bridge awareness with actionable feedback. EcoTrack converts abstract variables into concrete, gamified targets.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-left">
              {[
                { title: '1. Calculate', desc: 'Compute details across travel, home grids, foods, and discarded trash.', icon: Star, iconClass: 'fill-current text-primary' },
                { title: '2. Perform Tasks', desc: 'Tackle custom recommendations to credit points and improve your score.', icon: Award, iconClass: 'text-primary' },
                { title: '3. Claim Badges', desc: 'Unlock milestones like "Green Warrior" to mark your conservation path.', icon: ChevronRight, iconClass: 'text-primary' }
              ].map((step, idx) => (
                <div key={idx} className="bg-card-light p-5 rounded-card border border-border-light shadow-sm">
                  <h4 className="font-bold text-primary font-display flex items-center gap-1.5 text-sm">
                    <step.icon className={`h-4.5 w-4.5 ${step.iconClass}`} /> {step.title}
                  </h4>
                  <p className="text-[11px] text-text-muted mt-2.5 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Pledge Wall */}
        <div className="border border-border-light bg-card-light rounded-section p-8 lg:p-12 relative overflow-hidden shadow-sm">
          {showCelebration && (
            <div className="absolute inset-0 bg-primary/10 flex items-center justify-center animate-fade-in z-20 backdrop-blur-[1px]">
              <div className="bg-card-light border border-border-light rounded-card p-6 shadow-eco text-center space-y-2 max-w-sm">
                <Award className="h-12 w-12 text-primary mx-auto animate-bounce" />
                <h3 className="font-bold text-text-dark text-lg font-display">Pledge Logged!</h3>
                <p className="text-xs text-text-muted">Thanks for committing. +25 Eco Points credited to your profile.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Form Column */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-text-dark font-display">
                Sign the Environmental Pledge
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Choose a pledge commit level. Joining the wall signals active involvement in carbon reduction patterns.
              </p>

              <form onSubmit={handlePledgeSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider block">Choose Your Commitment</label>
                  <select
                    value={selectedPledge}
                    onChange={(e) => setSelectedPledge(e.target.value)}
                    className="w-full rounded-xl border border-border-light bg-bg-light px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {pledgeTemplates.map((tpl, i) => (
                      <option key={i} value={tpl}>{tpl}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-text-dark uppercase tracking-wider block">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Liam Johnson"
                    value={pledgerName}
                    onChange={(e) => setPledgerName(e.target.value)}
                    className="w-full rounded-xl border border-border-light bg-bg-light px-4 py-3 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold py-3 px-4 shadow-sm hover:shadow-primary/10 transition-all cursor-pointer focus:outline-none"
                >
                  <span>Sign Pledges Wall</span>
                </button>
                
                {hasPledged && (
                  <p className="text-[11px] text-primary text-center font-bold">
                    ✓ You have signed a commitment! (Feel free to pledge multiple goals)
                  </p>
                )}
              </form>
            </div>

            {/* List Column */}
            <div className="space-y-6">
              <h3 className="text-base font-bold text-text-dark font-display">
                Recent Signatures:
              </h3>
              
              <div className="max-h-[340px] overflow-y-auto pr-2 space-y-4">
                {pledges.map((p, index) => (
                  <div 
                    key={index} 
                    className="rounded-xl border border-border-light bg-bg-light/40 p-4 shadow-sm space-y-2 transition-transform hover:translate-x-1 duration-200"
                  >
                    <div className="flex items-center justify-between text-[10px] text-text-muted">
                      <span className="font-bold text-primary">{p.name}</span>
                      <span>{p.date}</span>
                    </div>
                    <p className="text-xs font-semibold text-text-dark italic">
                      "{p.pledge}"
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
