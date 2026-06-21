// Carbon footprint factors and calculations
export const CARBON_FACTORS = {
  transport: 0.12, // kg CO2 per km (average car)
  electricity: 0.85, // kg CO2 per kWh (coal/gas heavy grid average)
  waste: 0.5, // kg CO2 per kg of plastic waste
  diet: {
    vegan: 300,       // kg CO2 per year
    vegetarian: 400,  // kg CO2 per year
    flexitarian: 600, // kg CO2 per year (semi-vegetarian)
    meatHeavy: 900    // kg CO2 per year
  }
};

// Conversion factors for offsets
export const OFFSET_FACTORS = {
  treeOffsetPerYear: 22.0, // A mature tree absorbs ~22kg of CO2 per year
  solarOffsetPerKwh: 0.7,   // 1 kWh solar offsets ~0.7kg grid emission
  compostOffsetPerKg: 0.4   // 1 kg food waste composted offsets ~0.4kg landfill emission
};

// Global statistics for comparison
export const GLOBAL_STATS = {
  averageFootprint: 4500, // kg CO2/year per average individual
  targetFootprint: 2000,  // IPCC target for warming limit (< 2 tons/year)
  totalUsersSample: 2490,
  averageEcoScore: 68
};

// Gamification: Badges structure
export const BADGES = [
  {
    id: 'green-seedling',
    name: 'Green Seedling',
    description: 'Calculated your carbon footprint for the first time.',
    icon: 'Leaf',
    color: 'from-emerald-400 to-green-500',
    darkColor: 'from-emerald-600 to-green-800',
    points: 50,
    requirement: 'Log your first footprint entry'
  },
  {
    id: 'eco-conscious',
    name: 'Eco Conscious',
    description: 'Maintained a carbon footprint below the global average.',
    icon: 'Shield',
    color: 'from-cyan-400 to-blue-500',
    darkColor: 'from-cyan-600 to-blue-800',
    points: 100,
    requirement: 'Footprint under 4,500 kg CO₂/year'
  },
  {
    id: 'green-warrior',
    name: 'Green Warrior',
    description: 'Achieved an Eco Score of 85 or above.',
    icon: 'Award',
    color: 'from-orange-400 to-red-500',
    darkColor: 'from-orange-600 to-red-800',
    points: 150,
    requirement: 'Eco Score >= 85'
  },
  {
    id: 'trash-eliminator',
    name: 'Trash Eliminator',
    description: 'Completed all waste reduction personalized recommendations.',
    icon: 'Trash2',
    color: 'from-yellow-400 to-amber-500',
    darkColor: 'from-yellow-600 to-amber-800',
    points: 100,
    requirement: 'Complete waste reduction recommendations'
  },
  {
    id: 'energy-saver',
    name: 'Energy Saver',
    description: 'Completed all energy saving personalized recommendations.',
    icon: 'Zap',
    color: 'from-purple-400 to-indigo-500',
    darkColor: 'from-purple-600 to-indigo-800',
    points: 100,
    requirement: 'Complete energy saving recommendations'
  },
  {
    id: 'carbon-champion',
    name: 'Carbon Champion',
    description: 'Achieved a perfect or outstanding Eco Score of 95+.',
    icon: 'Sparkles',
    color: 'from-pink-500 to-rose-500',
    darkColor: 'from-pink-700 to-rose-900',
    points: 300,
    requirement: 'Eco Score >= 95'
  }
];

// Default Initial Setup Values for Calculator Forms
export const CALCULATOR_DEFAULTS = {
  transportKm: 50,     // daily km
  electricityKwh: 200,  // monthly kWh
  dietType: 'flexitarian', // diet
  plasticKg: 5         // weekly plastic usage kg
};

/**
 * Calculates carbon emissions based on user inputs
 * @param {number} transportKm - daily km travelled
 * @param {number} electricityUnits - monthly electricity units in kWh
 * @param {string} dietType - vegetarian, vegan, flexitarian, meatHeavy
 * @param {number} plasticUsage - weekly plastic usage in kg
 * @returns {Object} detailed emissions in kg CO2/year and total
 */
export const calculateEmissions = (transportKm, electricityUnits, dietType, plasticUsage) => {
  const transportEmission = parseFloat(transportKm || 0) * CARBON_FACTORS.transport * 365; // annual
  const electricityEmission = parseFloat(electricityUnits || 0) * CARBON_FACTORS.electricity * 12; // annual
  
  const dietKey = dietType in CARBON_FACTORS.diet ? dietType : 'flexitarian';
  const foodEmission = CARBON_FACTORS.diet[dietKey];
  
  const wasteEmission = parseFloat(plasticUsage || 0) * CARBON_FACTORS.waste * 52; // annual
  
  const total = transportEmission + electricityEmission + foodEmission + wasteEmission;
  
  return {
    transport: Math.round(transportEmission),
    electricity: Math.round(electricityEmission),
    food: Math.round(foodEmission),
    waste: Math.round(wasteEmission),
    total: Math.round(total)
  };
};

/**
 * Calculates how many trees are required to offset an annual emission in kg CO2
 * @param {number} totalCo2 - emission in kg CO2/year
 * @returns {number} number of trees needed (rounded up)
 */
export const calculateTreesNeeded = (totalCo2) => {
  return Math.ceil(totalCo2 / OFFSET_FACTORS.treeOffsetPerYear);
};

/**
 * Maps a total emission figure to an eco-status badge
 * @param {number} totalCo2 - total emission in kg CO2/year
 * @returns {Object} badge name and color properties
 */
export const getEcoStatusBadge = (totalCo2) => {
  if (totalCo2 < 1500) {
    return { name: 'Eco Guardian', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' };
  } else if (totalCo2 < 3000) {
    return { name: 'Green Warrior', color: 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300 border border-green-200 dark:border-green-800' };
  } else if (totalCo2 < 4500) {
    return { name: 'Eco Conscious', color: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800' };
  } else {
    return { name: 'Carbon Contributor', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800' };
  }
};
