import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateEmissions, calculateTreesNeeded, GLOBAL_STATS, BADGES } from '../services/carbonCalculator';
import { getSuggestionsForUser } from '../utils/suggestions';

const EcoContext = createContext();

export const useEco = () => useContext(EcoContext);

const DEFAULT_CHALLENGES = [
  {
    id: 'challenge-bike',
    title: 'Pedal Power',
    description: 'Ride a bicycle or walk for all travels under 5km this week.',
    points: 75,
    category: 'transport',
    difficulty: 'Medium',
    completed: false,
    joined: false
  },
  {
    id: 'challenge-lights',
    title: 'Lights Out',
    description: 'Turn off all standby appliances and unplug vampire loads for 3 days.',
    points: 40,
    category: 'electricity',
    difficulty: 'Easy',
    completed: false,
    joined: false
  },
  {
    id: 'challenge-veg',
    title: 'Plant Powered',
    description: 'Eat strictly vegan or vegetarian meals for 5 consecutive days.',
    points: 80,
    category: 'food',
    difficulty: 'Hard',
    completed: false,
    joined: false
  },
  {
    id: 'challenge-tree',
    title: 'Branching Out',
    description: 'Plant a tree in your community or support a virtual planting project.',
    points: 120,
    category: 'offset',
    difficulty: 'Hard',
    completed: false,
    joined: false
  },
  {
    id: 'challenge-plastic',
    title: 'Zero-Waste Hero',
    description: 'Use zero single-use plastic water bottles or bags for one full week.',
    points: 60,
    category: 'waste',
    difficulty: 'Medium',
    completed: false,
    joined: false
  }
];

export const EcoProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home');
  const [history, setHistory] = useState([]);
  const [currentFootprint, setCurrentFootprint] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [challenges, setChallenges] = useState([]);
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState([]);
  const [ecoScore, setEcoScore] = useState(50);
  const [loading, setLoading] = useState(true);

  // Seed default history data for demonstration
  const getSeededHistory = () => {
    return [
      {
        id: 'seed-1',
        transport: 1800,
        electricity: 1600,
        food: 900,
        waste: 260,
        total: 4560,
        inputs: { transportKm: 41, electricityUnits: 156, dietType: 'meatHeavy', plasticUsage: 10 },
        timestamp: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString() // 3 months ago
      },
      {
        id: 'seed-2',
        transport: 1500,
        electricity: 1400,
        food: 600,
        waste: 200,
        total: 3700,
        inputs: { transportKm: 34, electricityUnits: 137, dietType: 'flexitarian', plasticUsage: 7.5 },
        timestamp: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString() // 2 months ago
      },
      {
        id: 'seed-3',
        transport: 1200,
        electricity: 1100,
        food: 400,
        waste: 130,
        total: 2830,
        inputs: { transportKm: 27, electricityUnits: 108, dietType: 'vegetarian', plasticUsage: 5 },
        timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() // 1 month ago
      }
    ];
  };

  // Load from LocalStorage
  useEffect(() => {
    // 1. History
    const savedHistory = localStorage.getItem('ecotrack_history');
    let activeHistory = [];
    if (savedHistory) {
      activeHistory = JSON.parse(savedHistory);
    } else {
      activeHistory = getSeededHistory();
      localStorage.setItem('ecotrack_history', JSON.stringify(activeHistory));
    }
    setHistory(activeHistory);

    if (activeHistory.length > 0) {
      const sorted = [...activeHistory].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      setCurrentFootprint(sorted[0]);
    }

    // 2. Challenges
    const savedChallenges = localStorage.getItem('ecotrack_challenges');
    if (savedChallenges) {
      setChallenges(JSON.parse(savedChallenges));
    } else {
      setChallenges(DEFAULT_CHALLENGES);
      localStorage.setItem('ecotrack_challenges', JSON.stringify(DEFAULT_CHALLENGES));
    }

    // 3. Points & Badges
    const savedPoints = localStorage.getItem('ecotrack_points');
    if (savedPoints) {
      setPoints(Number(savedPoints));
    } else {
      setPoints(50); // Start with welcome points
      localStorage.setItem('ecotrack_points', '50');
    }

    const savedBadges = localStorage.getItem('ecotrack_badges');
    if (savedBadges) {
      setBadges(JSON.parse(savedBadges));
    } else {
      setBadges([]);
    }

    setLoading(false);
  }, []);

  // Generate recommendations and calculate eco score when footprint or recommendations change
  useEffect(() => {
    if (currentFootprint) {
      // Load completed recommendation IDs
      const savedCompletedSugs = localStorage.getItem('ecotrack_completed_suggestions');
      const completedIds = savedCompletedSugs ? JSON.parse(savedCompletedSugs) : [];

      const rawSuggestions = getSuggestionsForUser(currentFootprint);
      const suggestionsWithStatus = rawSuggestions.map(s => ({
        ...s,
        completed: completedIds.includes(s.id)
      }));
      setSuggestions(suggestionsWithStatus);

      // Calculate Eco Score
      // Base score derived from footprint
      const footprint = currentFootprint.total;
      let baseScore = 50;

      if (footprint <= 2000) {
        baseScore = 90 + Math.max(0, Math.round((2000 - footprint) / 200));
        baseScore = Math.min(100, baseScore);
      } else {
        baseScore = Math.max(10, Math.round(90 - (footprint - 2000) / 100));
      }

      // Completed suggestions bonus
      const completedSuggestions = suggestionsWithStatus.filter(s => s.completed);
      const completedBonus = completedSuggestions.reduce((acc, curr) => acc + curr.ecoScoreReward, 0);

      // Completed challenges bonus
      const completedChallenges = challenges.filter(c => c.completed);
      const challengeBonus = completedChallenges.length * 5;

      const finalScore = Math.min(100, Math.round(baseScore + completedBonus + challengeBonus));
      setEcoScore(finalScore);

      // Badge Checks
      const newBadges = [...badges];
      let badgesUpdated = false;

      const unlockBadge = (badgeId) => {
        if (!newBadges.includes(badgeId)) {
          newBadges.push(badgeId);
          badgesUpdated = true;
          // Award points for unlocking a badge
          const badgeDetails = BADGES.find(b => b.id === badgeId);
          if (badgeDetails) {
            setPoints(prev => {
              const next = prev + badgeDetails.points;
              localStorage.setItem('ecotrack_points', next.toString());
              return next;
            });
          }
        }
      };

      // Seedling Badge (first calculation logged)
      if (activeHistoryHasNonSeedEntries()) {
        unlockBadge('green-seedling');
      }

      // Eco Conscious Badge (footprint below average)
      if (footprint < GLOBAL_STATS.averageFootprint) {
        unlockBadge('eco-conscious');
      }

      // Green Warrior Badge (Score >= 85)
      if (finalScore >= 85) {
        unlockBadge('green-warrior');
      }

      // Carbon Champion Badge (Score >= 95)
      if (finalScore >= 95) {
        unlockBadge('carbon-champion');
      }

      // Trash Eliminator Badge (Completed all waste recommendations)
      const wasteSugs = suggestionsWithStatus.filter(s => s.category === 'waste');
      if (wasteSugs.length > 0 && wasteSugs.every(s => s.completed)) {
        unlockBadge('trash-eliminator');
      }

      // Energy Saver Badge (Completed all electricity recommendations)
      const energySugs = suggestionsWithStatus.filter(s => s.category === 'electricity');
      if (energySugs.length > 0 && energySugs.every(s => s.completed)) {
        unlockBadge('energy-saver');
      }

      if (badgesUpdated) {
        setBadges(newBadges);
        localStorage.setItem('ecotrack_badges', JSON.stringify(newBadges));
      }
    } else {
      setSuggestions([]);
      setEcoScore(50);
    }
  }, [currentFootprint, challenges]);

  // Helper: check if we have any logged entry other than standard seed entries
  const activeHistoryHasNonSeedEntries = () => {
    return history.some(entry => !entry.id.startsWith('seed-'));
  };

  const addPoints = (amount) => {
    setPoints(prev => {
      const next = Math.max(0, prev + amount);
      localStorage.setItem('ecotrack_points', next.toString());
      return next;
    });
  };

  const logCalculation = (inputs) => {
    const computed = calculateEmissions(inputs.transportKm, inputs.electricityUnits, inputs.dietType, inputs.plasticUsage);
    const newEntry = {
      id: 'calc-' + Date.now(),
      ...computed,
      inputs,
      timestamp: new Date().toISOString()
    };

    const updatedHistory = [newEntry, ...history];
    setHistory(updatedHistory);
    setCurrentFootprint(newEntry);
    localStorage.setItem('ecotrack_history', JSON.stringify(updatedHistory));

    // Award standard points for logging footprint
    addPoints(30);
  };

  const toggleRecommendation = (id) => {
    const savedCompletedSugs = localStorage.getItem('ecotrack_completed_suggestions');
    let completedIds = savedCompletedSugs ? JSON.parse(savedCompletedSugs) : [];

    const item = suggestions.find(s => s.id === id);
    if (!item) return;

    let isNowCompleted = false;
    if (completedIds.includes(id)) {
      completedIds = completedIds.filter(x => x !== id);
      addPoints(-item.points);
    } else {
      completedIds.push(id);
      addPoints(item.points);
      isNowCompleted = true;
    }

    localStorage.setItem('ecotrack_completed_suggestions', JSON.stringify(completedIds));
    
    // Update active suggestions UI state
    setSuggestions(prev => prev.map(s => s.id === id ? { ...s, completed: isNowCompleted } : s));
  };

  const joinChallenge = (id) => {
    const updated = challenges.map(c => c.id === id ? { ...c, joined: true } : c);
    setChallenges(updated);
    localStorage.setItem('ecotrack_challenges', JSON.stringify(updated));
  };

  const completeChallenge = (id) => {
    const cItem = challenges.find(c => c.id === id);
    if (!cItem) return;

    const updated = challenges.map(c => c.id === id ? { ...c, completed: true, joined: false } : c);
    setChallenges(updated);
    localStorage.setItem('ecotrack_challenges', JSON.stringify(updated));
    addPoints(cItem.points);
  };

  const clearHistory = () => {
    localStorage.removeItem('ecotrack_history');
    localStorage.removeItem('ecotrack_completed_suggestions');
    localStorage.removeItem('ecotrack_points');
    localStorage.removeItem('ecotrack_badges');
    
    const freshChallenges = DEFAULT_CHALLENGES.map(c => ({ ...c, completed: false, joined: false }));
    setChallenges(freshChallenges);
    localStorage.setItem('ecotrack_challenges', JSON.stringify(freshChallenges));

    setHistory([]);
    setCurrentFootprint(null);
    setSuggestions([]);
    setBadges([]);
    setPoints(50); // reset to welcome points
  };

  return (
    <EcoContext.Provider value={{
      activePage,
      setActivePage,
      history,
      currentFootprint,
      suggestions,
      challenges,
      points,
      badges,
      ecoScore,
      loading,
      logCalculation,
      toggleRecommendation,
      joinChallenge,
      completeChallenge,
      clearHistory,
      addPoints
    }}>
      {children}
    </EcoContext.Provider>
  );
};
