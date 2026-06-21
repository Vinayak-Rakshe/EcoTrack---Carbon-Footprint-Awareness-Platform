export const SUGGESTION_TEMPLATES = [
  {
    id: 'transport-carpool',
    category: 'transport',
    action: 'Carpool or use public transit 2 days/week',
    details: 'Sharing rides or riding the bus/train reduces your travel emissions significantly.',
    points: 15,
    impact: 'High',
    ecoScoreReward: 5
  },
  {
    id: 'transport-bike',
    category: 'transport',
    action: 'Replace short car trips (<5km) with walking or cycling',
    details: 'Short trips are highly inefficient for cars. Walking or biking is emission-free and healthier.',
    points: 20,
    impact: 'High',
    ecoScoreReward: 6
  },
  {
    id: 'energy-led',
    category: 'electricity',
    action: 'Upgrade standard bulbs to energy-saving LEDs',
    details: 'LEDs consume up to 80% less electricity and last 25 times longer than incandescent bulbs.',
    points: 10,
    impact: 'Medium',
    ecoScoreReward: 3
  },
  {
    id: 'energy-thermostat',
    category: 'electricity',
    action: 'Adjust thermostat by 2 degrees (higher in summer, lower in winter)',
    details: 'Heating and cooling comprise the majority of home energy use. A slight shift saves massive power.',
    points: 12,
    impact: 'Medium',
    ecoScoreReward: 4
  },
  {
    id: 'energy-unplug',
    category: 'electricity',
    action: 'Unplug idle electronics & use smart power strips',
    details: 'Vampire power draw accounts for up to 10% of residential electricity bills.',
    points: 8,
    impact: 'Low',
    ecoScoreReward: 2
  },
  {
    id: 'food-meatless',
    category: 'food',
    action: 'Join the "Meatless Mondays" campaign',
    details: 'A plant-based diet has a carbon footprint up to 60% lower than a meat-rich diet.',
    points: 12,
    impact: 'High',
    ecoScoreReward: 4
  },
  {
    id: 'food-local',
    category: 'food',
    action: 'Buy locally grown organic food',
    details: 'Reduces "food miles" — the energy required to transport foods across states or countries.',
    points: 10,
    impact: 'Medium',
    ecoScoreReward: 3
  },
  {
    id: 'waste-reusable',
    category: 'waste',
    action: 'Eliminate single-use plastic cups and shopping bags',
    details: 'Switch to a reusable bottle and canvas tote bags. Plastics take up to 500 years to degrade.',
    points: 10,
    impact: 'Medium',
    ecoScoreReward: 3
  },
  {
    id: 'waste-compost',
    category: 'waste',
    action: 'Start composting food scraps and organic waste',
    details: 'Organic matter in landfills releases methane (a potent greenhouse gas). Composting returns nutrients to soil.',
    points: 15,
    impact: 'Medium',
    ecoScoreReward: 4
  }
];

/**
 * Generates suggestions based on the user's specific emission results
 * @param {Object} emissions - object containing transport, electricity, food, waste, total emissions in kg CO2/year
 * @returns {Array} List of suggestions tailored to user footprint
 */
export const getSuggestionsForUser = (emissions) => {
  if (!emissions) return SUGGESTION_TEMPLATES;

  const thresholdMap = {
    transport: 1000,   // kg CO2/year
    electricity: 1000, // kg CO2/year
    food: 500,         // kg CO2/year
    waste: 100         // kg CO2/year
  };

  // Sort categories by highest emission ratio compared to its standard threshold
  const categoryRatios = Object.keys(thresholdMap).map(cat => ({
    category: cat,
    ratio: (emissions[cat] || 0) / thresholdMap[cat]
  })).sort((a, b) => b.ratio - a.ratio);

  // Return suggestions corresponding to the top categories or prioritize higher emissions
  let suggestions = [];
  
  categoryRatios.forEach(({ category }) => {
    const matchingTemplates = SUGGESTION_TEMPLATES.filter(t => t.category === category);
    suggestions = [...suggestions, ...matchingTemplates];
  });

  return suggestions.map(s => ({
    ...s,
    completed: false
  }));
};
