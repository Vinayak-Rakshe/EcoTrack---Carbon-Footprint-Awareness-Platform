import React, { useState } from 'react';
import { BookOpen, HelpCircle, Compass, Zap, Utensils, Trash2, ChevronDown, Award } from 'lucide-react';

export default function Learn() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const educationalCards = [
    {
      title: 'The Greenhouse Effect',
      desc: 'Certain gases (CO₂, CH₄, N₂O) act like a thermal blanket. They absorb outgoing infrared radiation from Earth and re-emit it, causing thermal entrapment that warms the surface.',
      icon: HelpCircle,
      color: 'text-red-500 bg-red-50 dark:bg-red-950/20'
    },
    {
      title: 'Net-Zero vs Carbon Neutral',
      desc: 'Carbon Neutrality involves offsetting emissions by purchasing carbon credits. Net-Zero targets a deep, actual reduction of greenhouse outputs, offsetting only residual, unavoidable fractions.',
      icon: Compass,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20'
    },
    {
      title: 'Compounded Action Ratio',
      desc: 'Over 70% of global greenhouse emissions are directly linked to consumer habits. When multiplied across millions of households, minor modifications create strong positive shifts.',
      icon: Award,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20'
    }
  ];

  const accordionTips = [
    {
      category: 'Home Electricity Audit',
      icon: Zap,
      color: 'text-amber-500',
      title: 'Reduce Domestic Vampires & Thermostats',
      content: 'Heating and cooling comprise 50% of home energy loads. Adjusting your thermostat by 2 degrees saves around 360 kg of CO₂ annually. Upgrading standard incandescent bulbs to LEDs reduces energy usage by 80% and reduces utility costs. Using smart power strips prevents vampire load draws from idle standby electronics.'
    },
    {
      category: 'Eco-Friendly Transportation',
      icon: Compass,
      color: 'text-blue-500',
      title: 'Optimize Travel and Commuting Modes',
      content: 'Commutes compose the majority of individual footprints. Walking or cycling for distances under 5km creates zero emissions. Sharing rides or taking public trains/buses drops emissions by 60%. Maintaining vehicle tire pressures improves fuel efficiency by 3%, lowering fuel usage.'
    },
    {
      category: 'Diet & Agriculture Adjustments',
      icon: Utensils,
      color: 'text-red-500',
      title: 'Embrace Plants & Sustainable Food',
      content: 'Ranching livestock is highly resource-intensive, emitting significant methane. Swapping red meat for plant-based proteins just 3 days a week mitigates roughly 400 kg of carbon annually. Buying locally grown products reduces transportation emissions ("food miles") and preserves resources.'
    },
    {
      category: 'Circular Waste Habits',
      icon: Trash2,
      color: 'text-purple-500',
      title: 'Minimizing Refuse & Food Composting',
      content: 'Decomposing organic food waste in landfill dumps produces methane. Composting converts scraps into nutrients, avoiding landfill gas emissions. Buying items with minimal single-use packaging reduces production-level fossil reliance and lowers the weight of plastics discarded.'
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      
      {/* Page Header */}
      <div className="space-y-1.5 text-center sm:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-text-dark sm:text-4xl font-display flex items-center gap-2 justify-center sm:justify-start">
          <BookOpen className="h-8 w-8 text-primary" />
          <span>Educational Hub</span>
        </h1>
        <p className="text-sm text-text-muted max-w-2xl">
          Deepen your understanding of climate mechanisms and study how minor actions yield major reductions.
        </p>
      </div>

      {/* Educational Fact Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-text-dark font-display">Core Climate Concepts</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationalCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div 
                key={i} 
                className="rounded-card border border-border-light bg-card-light p-6 shadow-sm space-y-4 hover-card"
              >
                <div className={`p-2.5 rounded-xl border border-border-light w-fit ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-text-dark font-display">{card.title}</h3>
                <p className="text-xs text-text-muted leading-relaxed">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accordion Lifestyle Tips Section */}
      <div className="space-y-6 max-w-3xl">
        <div className="space-y-1.5">
          <h2 className="text-lg font-bold text-text-dark font-display">Practical Reduction Guides</h2>
          <p className="text-xs text-text-muted">Click each topic below to expand details and learn practical strategies.</p>
        </div>

        <div className="space-y-4">
          {accordionTips.map((tip, index) => {
            const Icon = tip.icon;
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="rounded-card border border-border-light bg-card-light overflow-hidden shadow-sm transition-all duration-300"
              >
                {/* Accordion Toggle Bar */}
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-5 text-left font-bold text-text-dark font-display focus:outline-none cursor-pointer hover:bg-bg-light/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl bg-bg-light border border-border-light shrink-0 ${tip.color}`}>
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider block">{tip.category}</span>
                      <span className="text-sm font-semibold">{tip.title}</span>
                    </div>
                  </div>
                  <ChevronDown 
                    className={`h-5 w-5 text-text-muted transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`} 
                  />
                </button>

                {/* Collapsible Content */}
                <div 
                  className={`accordion-content ${isOpen ? 'open' : ''} border-t border-border-light/60 bg-bg-light/20`}
                >
                  <div className="p-6 text-xs text-text-muted leading-relaxed space-y-2">
                    <p>{tip.content}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
