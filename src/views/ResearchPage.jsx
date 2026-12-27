import React, { useMemo, useState } from 'react';
import {
  ArrowLeft, Atom, Brain, Droplets, Dna, Activity,
  ShieldCheck, Lock, Check, Zap, Search, FlaskConical,
  BookOpen, Sparkles, Target, Award, Microscope,
  Utensils, Plus, Trash2, Coins, Star, Beef,
  Egg, Milk, Leaf
} from 'lucide-react';

import { useGame } from '../context/GameContext';
import { navigationManager } from '../services/navigationManager';
import { sound } from '../services/soundEngine';

const NODES = [
  {
    id: 'res_core',
    title: 'Human Performance Core',
    category: 'FOUNDATION',
    cost: 0,
    icon: Atom,
    rarity: 'STARTER',
    color: 'cyan',
    description: 'Explore physical activity, nutrition and wellness.',
    details: [
      'Fundamentals of human performance',
      'Introduction to fitness science',
      'Understanding the body and its energy needs'
    ],
    prerequisite: null
  },
  {
    id: 'res_step_xp',
    title: 'Movement Intelligence',
    category: 'PERFORMANCE',
    cost: 2,
    icon: Activity,
    rarity: 'RARE',
    color: 'blue',
    description: 'Understand how consistent movement supports performance.',
    details: [
      'Understand daily movement patterns',
      'Improve activity consistency',
      'Study physical performance'
    ],
    prerequisite: 'res_core'
  },
  {
    id: 'res_hydration',
    title: 'Hydration Science',
    category: 'NUTRITION',
    cost: 2,
    icon: Droplets,
    rarity: 'RARE',
    color: 'cyan',
    description: 'Explore hydration and fluid balance.',
    details: [
      'Understand hydration fundamentals',
      'Explore fluid balance',
      'Study hydration during exercise'
    ],
    prerequisite: 'res_core'
  },
  {
    id: 'res_protein',
    title: 'Protein Research',
    category: 'NUTRITION',
    cost: 3,
    icon: Dna,
    rarity: 'EPIC',
    color: 'purple',
    description: 'Discover how dietary protein supports muscle maintenance and recovery.',
    details: [
      'Understand protein functions',
      'Explore dietary protein sources',
      'Study muscle repair and recovery'
    ],
    prerequisite: 'res_hydration'
  },
  {
    id: 'res_recovery',
    title: 'Recovery Intelligence',
    category: 'WELLNESS',
    cost: 3,
    icon: ShieldCheck,
    rarity: 'LEGENDARY',
    color: 'amber',
    description: 'Explore recovery principles and healthy training habits.',
    details: [
      'Understand recovery fundamentals',
      'Explore sleep and recovery',
      'Study training and rest balance'
    ],
    prerequisite: 'res_protein'
  }
];

// Approximate nutrition reference values.
// Values are per piece or per 100 g, as specified.
// Actual nutrition varies by food size, brand and preparation.

const FOOD_DATABASE = [
  {
    id: 'egg',
    name: 'Whole Egg',
    category: 'NON-VEGETARIAN',
    unit: 'piece',
    unitLabel: 'eggs',
    protein: 6.3,
    description: 'One large whole egg',
    icon: '🥚'
  },
  {
    id: 'egg-white',
    name: 'Egg White',
    category: 'NON-VEGETARIAN',
    unit: 'piece',
    unitLabel: 'egg whites',
    protein: 3.6,
    description: 'One large egg white',
    icon: '🍳'
  },
  {
    id: 'chicken',
    name: 'Chicken Breast (Cooked)',
    category: 'NON-VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 31,
    description: 'Cooked, skinless chicken breast per 100 g',
    icon: '🍗'
  },
  {
    id: 'soya',
    name: 'Soya Chunks (Dry)',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 52,
    description: 'Dry weight before soaking or cooking, per 100 g',
    icon: '🫘'
  },
  {
    id: 'paneer',
    name: 'Paneer',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 18.3,
    description: 'Approximate protein per 100 g',
    icon: '🧀'
  },
  {
    id: 'milk',
    name: 'Milk',
    category: 'VEGETARIAN',
    unit: 'ml',
    unitLabel: 'ml',
    protein: 3.3,
    description: 'Approximate protein per 100 ml',
    icon: '🥛'
  },
  {
    id: 'curd',
    name: 'Curd',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 3.5,
    description: 'Plain curd per 100 g',
    icon: '🥣'
  },
  {
    id: 'tofu',
    name: 'Tofu',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 17,
    description: 'Firm tofu per 100 g',
    icon: '◻️'
  },
  {
    id: 'dal',
    name: 'Cooked Dal',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 7.5,
    description: 'Cooked lentils per 100 g',
    icon: '🍲'
  },
  {
    id: 'chickpeas',
    name: 'Boiled Chickpeas',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 8.9,
    description: 'Boiled chickpeas per 100 g',
    icon: '🫘'
  },
  {
    id: 'peanuts',
    name: 'Peanuts',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 25.8,
    description: 'Peanuts per 100 g',
    icon: '🥜'
  },
  {
    id: 'oats',
    name: 'Oats (Dry)',
    category: 'VEGETARIAN',
    unit: 'grams',
    unitLabel: 'grams',
    protein: 13.2,
    description: 'Dry oats per 100 g',
    icon: '🌾'
  }
];

const COLORS = {
  cyan: {
    text: 'text-cyan-300',
    border: 'border-cyan-400/40',
    bg: 'bg-cyan-400/10'
  },
  blue: {
    text: 'text-blue-300',
    border: 'border-blue-400/40',
    bg: 'bg-blue-400/10'
  },
  purple: {
    text: 'text-purple-300',
    border: 'border-purple-400/40',
    bg: 'bg-purple-400/10'
  },
  amber: {
    text: 'text-amber-300',
    border: 'border-amber-400/40',
    bg: 'bg-amber-400/10'
  }
};

const FOOD_LOG_KEY = 'ia_protein_food_logs';
const CLAIM_KEY = 'ia_protein_claimed_dates';

function getToday() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0')
  ].join('-');
}

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export default function ResearchPage() {
  const {
    profile,
    researchPoints = 0,
    unlockedResearchNodes = ['res_core'],
    unlockResearchNode,
    addFitCoins,
    addXP
  } = useGame();

  const [selectedId, setSelectedId] = useState('res_core');
  const [mobileTab, setMobileTab] = useState('tree'); // 'protein' | 'tree' | 'details'
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState(null);

  const [selectedFoodId, setSelectedFoodId] = useState('egg');
  const [quantity, setQuantity] = useState('2');

  const [foodLogs, setFoodLogs] = useState(() =>
    readStorage(FOOD_LOG_KEY, {})
  );

  const [claimedDates, setClaimedDates] = useState(() =>
    readStorage(CLAIM_KEY, [])
  );

  const today = getToday();
  const todayFoods = foodLogs[today] || [];

  const weight = Number(profile?.weight);
  const validWeight = Number.isFinite(weight) && weight > 0
    ? weight
    : 70;

  // Editable fitness target formula.
  const proteinTarget = Math.round(validWeight * 1.6);

  const totalProtein = todayFoods.reduce(
    (sum, item) => sum + Number(item.protein || 0),
    0
  );

  const proteinConsumed = Math.round(totalProtein * 10) / 10;
  const remaining = Math.max(0, proteinTarget - totalProtein);

  const percentage = Math.min(
    100,
    Math.round((totalProtein / proteinTarget) * 100)
  );

  const targetReached = totalProtein >= proteinTarget;
  const rewardClaimed = claimedDates.includes(today);

  const selectedFood = FOOD_DATABASE.find(
    food => food.id === selectedFoodId
  ) || FOOD_DATABASE[0];

  const enteredQuantity = Number(quantity);

  const previewProtein = Number.isFinite(enteredQuantity) && enteredQuantity > 0
    ? selectedFood.unit === 'piece'
      ? enteredQuantity * selectedFood.protein
      : enteredQuantity * selectedFood.protein / 100
    : 0;

  const unlocked = useMemo(
    () => new Set(unlockedResearchNodes || ['res_core']),
    [unlockedResearchNodes]
  );

  const selectedNode =
    NODES.find(node => node.id === selectedId) || NODES[0];

  const completed = NODES.filter(node => unlocked.has(node.id)).length;

  const researchProgress = Math.round(
    (completed / NODES.length) * 100
  );

  const canUnlock = node =>
    !unlocked.has(node.id) &&
    Number(researchPoints) >= node.cost &&
    (!node.prerequisite || unlocked.has(node.prerequisite));

  const filteredNodes = NODES.filter(node =>
    `${node.title} ${node.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const showNotice = (type, message) => {
    setNotice({ type, message });
  };

  const handleUnlock = () => {
    if (unlocked.has(selectedNode.id)) return;

    if (!canUnlock(selectedNode)) {
      showNotice(
        'error',
        Number(researchPoints) < selectedNode.cost
          ? 'Not enough Research Points.'
          : 'Unlock the prerequisite node first.'
      );
      return;
    }

    const result = unlockResearchNode(
      selectedNode.id,
      selectedNode.cost
    );

    if (result?.success) {
      sound.playLevelUp();
      showNotice('success', result.message || 'Research unlocked!');
    } else {
      showNotice('error', result?.message || 'Unable to unlock research.');
    }
  };

  const handleAddFood = event => {
    event.preventDefault();

    const amount = Number(quantity);

    if (!Number.isFinite(amount) || amount <= 0 || amount > 5000) {
      showNotice('error', 'Please enter a valid food quantity.');
      return;
    }

    const protein = selectedFood.unit === 'piece'
      ? amount * selectedFood.protein
      : amount * selectedFood.protein / 100;

    const entry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      foodId: selectedFood.id,
      name: selectedFood.name,
      quantity: amount,
      unit: selectedFood.unitLabel,
      protein: Math.round(protein * 10) / 10,
      date: today
    };

    setFoodLogs(previous => {
      const updated = {
        ...previous,
        [today]: [...(previous[today] || []), entry]
      };

      localStorage.setItem(FOOD_LOG_KEY, JSON.stringify(updated));
      return updated;
    });

    sound.playClick();

    setNotice({
      type: 'success',
      message: `${selectedFood.name} added: ${entry.protein} g protein.`
    });
  };

  const handleDeleteFood = id => {
    setFoodLogs(previous => {
      const updated = {
        ...previous,
        [today]: (previous[today] || []).filter(
          item => item.id !== id
        )
      };

      localStorage.setItem(FOOD_LOG_KEY, JSON.stringify(updated));
      return updated;
    });

    sound.playClick();
    showNotice('success', 'Food entry removed.');
  };

  const handleClaimReward = () => {
    if (!targetReached || rewardClaimed) return;

    const savedClaims = readStorage(CLAIM_KEY, []);

    if (savedClaims.includes(today)) {
      setClaimedDates(savedClaims);
      showNotice('error', 'Daily reward already claimed.');
      return;
    }

    if (
      typeof addFitCoins !== 'function' ||
      typeof addXP !== 'function'
    ) {
      showNotice('error', 'Game reward system unavailable.');
      return;
    }

    const updatedClaims = [...savedClaims, today];

    // Save claim before granting rewards.
    localStorage.setItem(CLAIM_KEY, JSON.stringify(updatedClaims));
    setClaimedDates(updatedClaims);

    addFitCoins(50);
    addXP(10);

    sound.playLevelUp();

    showNotice(
      'success',
      'MISSION COMPLETE! +50 FITCOINS AND +10 XP!'
    );
  };

  const handleBack = () => {
    sound.playClick();
    navigationManager.goBack();
  };

  const NodeCard = ({ node, index }) => {
    const Icon = node.icon;
    const style = COLORS[node.color];
    const isActive = selectedId === node.id;
    const isDone = unlocked.has(node.id);
    const available = canUnlock(node);

    return (
      <button
        type="button"
        onClick={() => {
          sound.playClick();
          setSelectedId(node.id);
          if (window.innerWidth < 1024) setMobileTab('details');
        }}
        className={`flex min-h-[165px] w-full flex-col rounded-xl border p-4 text-left transition-all hover:-translate-y-1 ${
          isActive
            ? 'border-cyan-300/70 bg-cyan-400/10 shadow-lg shadow-cyan-500/10'
            : 'border-white/10 bg-[#0b1424] hover:border-cyan-400/30'
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[9px] font-black tracking-widest text-slate-500">
            NODE {String(index + 1).padStart(2, '0')}
          </span>

          {isDone
            ? <Check size={16} className="text-emerald-300" />
            : available
              ? <Zap size={16} className="text-cyan-300" />
              : <Lock size={16} className="text-slate-500" />
          }
        </div>

        <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl border ${style.border} ${style.bg} ${style.text}`}>
          <Icon size={22} />
        </div>

        <span className={`text-[9px] font-black tracking-widest ${style.text}`}>
          {node.category}
        </span>

        <h3 className="mt-1 text-sm font-bold text-white">
          {node.title}
        </h3>

        <div className="mt-auto flex justify-between border-t border-white/10 pt-3">
          <span className="text-[9px] text-slate-500">
            {node.rarity}
          </span>
          <span className="text-[10px] font-black text-cyan-300">
            {isDone ? 'ACQUIRED' : `${node.cost} RP`}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div
      className="relative h-full w-full overflow-y-auto overflow-x-hidden bg-[#050914] text-white"
      style={{
        paddingTop: 'env(safe-area-inset-top, 0px)',
        paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'env(safe-area-inset-left, 0px)',
        paddingRight: 'env(safe-area-inset-right, 0px)'
      }}
    >

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[120px]" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-blue-600/[0.06] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-4 py-5 sm:px-6 lg:px-8">

        {/* HEADER */}
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/20 pb-3 sm:mb-6 sm:pb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-[#0b1424] text-cyan-300 hover:bg-cyan-400/10"
              aria-label="Go back"
            >
              <ArrowLeft size={19} />
            </button>

            <div>
              <div className="mb-1 flex items-center gap-2 text-[9px] font-black tracking-[0.25em] text-cyan-400">
                <Sparkles size={12} />
                INNER AWAKENING SYSTEM
              </div>

              <h1 className="text-2xl font-black tracking-widest sm:text-3xl">
                RESEARCH <span className="text-cyan-400">TREE</span>
              </h1>

              <p className="mt-1 text-[9px] tracking-widest text-slate-500">
                EVOLVE YOUR KNOWLEDGE. UPGRADE YOUR POTENTIAL.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/[0.07] px-4 py-3">
            <p className="text-[9px] font-black tracking-widest text-slate-400">
              RESEARCH POINTS
            </p>
            <p className="text-xl font-black text-cyan-300">
              {researchPoints} RP
            </p>
          </div>
        </header>

        {/* MOBILE NESTED TABS */}
        <nav className="mb-4 grid grid-cols-3 gap-1.5 lg:hidden" aria-label="Research sections">
          <button
            type="button"
            className={`fh-tab-btn ${mobileTab === 'tree' ? 'is-active' : ''}`}
            onClick={() => { sound.playClick(); setMobileTab('tree'); }}
          >
            <Brain size={13} /> TREE
          </button>
          <button
            type="button"
            className={`fh-tab-btn ${mobileTab === 'details' ? 'is-active' : ''}`}
            onClick={() => { sound.playClick(); setMobileTab('details'); }}
          >
            <BookOpen size={13} /> INTEL
          </button>
          <button
            type="button"
            className={`fh-tab-btn ${mobileTab === 'protein' ? 'is-active' : ''}`}
            onClick={() => { sound.playClick(); setMobileTab('protein'); }}
          >
            <Dna size={13} /> PROTEIN
          </button>
        </nav>

        {/* RESEARCH OVERVIEW */}
        <section className="mb-4 hidden grid-cols-1 gap-3 sm:mb-6 sm:grid sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#0b1424] p-4">
            <Microscope size={17} className="mb-2 text-cyan-300" />
            <p className="text-[9px] font-black text-slate-500">TOTAL NODES</p>
            <p className="text-2xl font-black">{NODES.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0b1424] p-4">
            <Award size={17} className="mb-2 text-emerald-300" />
            <p className="text-[9px] font-black text-slate-500">UNLOCKED</p>
            <p className="text-2xl font-black text-emerald-300">
              {completed}/{NODES.length}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0b1424] p-4">
            <Target size={17} className="mb-2 text-amber-300" />
            <p className="text-[9px] font-black text-slate-500">COMPLETION</p>
            <p className="text-2xl font-black text-amber-300">
              {researchProgress}%
            </p>
          </div>
        </section>

        {/* DAILY PROTEIN TRACKER */}
        <section className={`${mobileTab === 'protein' ? 'block' : 'hidden'} mb-7 overflow-hidden rounded-2xl border border-emerald-400/25 bg-[#0b1720] lg:block`}>

          <div className="border-b border-emerald-400/15 bg-emerald-400/[0.05] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <Dna size={25} />
                </div>

                <div>
                  <p className="text-[9px] font-black tracking-[0.2em] text-emerald-300">
                    DAILY FITNESS MISSION
                  </p>
                  <h2 className="text-xl font-black tracking-wider">
                    PROTEIN CHALLENGE
                  </h2>
                </div>
              </div>

              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[9px] font-black text-emerald-300">
                DAILY MISSION
              </span>
            </div>
          </div>

          <div className="grid gap-5 p-5 lg:grid-cols-2">

            {/* PROTEIN PROGRESS */}
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-slate-400">
                TODAY'S PROTEIN INTAKE
              </p>

              <div className="mb-2 flex items-end gap-2">
                <span className="text-4xl font-black text-emerald-300">
                  {proteinConsumed}
                </span>
                <span className="pb-1 text-sm text-slate-500">
                  / {proteinTarget} g
                </span>
              </div>

              <div className="mb-2 h-3 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="flex justify-between text-[10px]">
                <span className="text-emerald-300">
                  {percentage}% completed
                </span>
                <span className="text-slate-500">
                  {remaining.toFixed(1)} g remaining
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3">
                <p className="text-[9px] font-black tracking-widest text-slate-400">
                  DAILY PROTEIN TARGET
                </p>
                <p className="mt-1 text-lg font-black text-white">
                  {proteinTarget} g
                </p>
                <p className="text-[10px] text-slate-500">
                  Based on {validWeight} kg × 1.6 g/kg.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.05] p-3">
                  <Coins size={18} className="mb-2 text-amber-300" />
                  <p className="text-xl font-black text-amber-300">+50</p>
                  <p className="text-[9px] text-slate-400">FITCOINS</p>
                </div>

                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/[0.05] p-3">
                  <Star size={18} className="mb-2 text-cyan-300" />
                  <p className="text-xl font-black text-cyan-300">+10</p>
                  <p className="text-[9px] text-slate-400">XP</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClaimReward}
                disabled={!targetReached || rewardClaimed}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-4 text-xs font-black tracking-widest transition ${
                  rewardClaimed
                    ? 'cursor-not-allowed border border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                    : targetReached
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-[#03140e] hover:brightness-110'
                      : 'cursor-not-allowed border border-white/10 bg-slate-800 text-slate-500'
                }`}
              >
                {rewardClaimed
                  ? <><Check size={16} /> REWARD CLAIMED</>
                  : targetReached
                    ? <><Award size={16} /> CLAIM DAILY REWARD</>
                    : <><Lock size={16} /> COMPLETE PROTEIN TARGET</>
                }
              </button>
            </div>

            {/* FOOD ENTRY */}
            <div className="rounded-xl border border-white/10 bg-black/20 p-4">

              <div className="mb-4 flex items-center gap-2">
                <Utensils size={18} className="text-emerald-300" />
                <h3 className="text-sm font-black tracking-wider">
                  ADD YOUR FOOD
                </h3>
              </div>

              <form onSubmit={handleAddFood} className="space-y-4">

                <div>
                  <label className="mb-2 block text-[10px] text-slate-400">
                    SELECT FOOD ITEM
                  </label>

                  <select
                    value={selectedFoodId}
                    onChange={event => {
                      const food = FOOD_DATABASE.find(
                        item => item.id === event.target.value
                      );
                      setSelectedFoodId(event.target.value);

                      setQuantity(food?.unit === 'piece' ? '2' : '100');
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#07101c] px-3 py-3 text-sm text-white outline-none focus:border-emerald-400/60"
                  >
                    <optgroup label="NON-VEGETARIAN">
                      {FOOD_DATABASE.filter(
                        food => food.category === 'NON-VEGETARIAN'
                      ).map(food => (
                        <option key={food.id} value={food.id}>
                          {food.icon} {food.name}
                        </option>
                      ))}
                    </optgroup>

                    <optgroup label="VEGETARIAN">
                      {FOOD_DATABASE.filter(
                        food => food.category === 'VEGETARIAN'
                      ).map(food => (
                        <option key={food.id} value={food.id}>
                          {food.icon} {food.name}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  <p className="mt-2 text-[10px] text-slate-500">
                    {selectedFood.description}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-[10px] text-slate-400">
                    QUANTITY ({selectedFood.unitLabel.toUpperCase()})
                  </label>

                  <input
                    type="number"
                    min="0.1"
                    max="5000"
                    step="any"
                    value={quantity}
                    onChange={event => setQuantity(event.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#07101c] px-3 py-3 text-sm text-white outline-none focus:border-emerald-400/60"
                    placeholder="Enter quantity"
                  />
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.05] p-4">
                  <p className="text-[9px] font-black tracking-widest text-slate-400">
                    CALCULATED PROTEIN
                  </p>

                  <p className="mt-1 text-3xl font-black text-emerald-300">
                    {previewProtein.toFixed(1)} g
                  </p>

                  <p className="text-[9px] text-slate-500">
                    Automatically calculated from selected food and quantity.
                  </p>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-3 text-xs font-black tracking-widest text-[#03140e] transition hover:bg-emerald-400"
                >
                  <Plus size={16} /> ADD FOOD TO DAILY LOG
                </button>
              </form>

              {/* FOOD HISTORY */}
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[10px] font-black tracking-widest text-slate-300">
                    TODAY'S FOOD LOG
                  </h3>
                  <span className="text-[9px] text-slate-500">
                    {todayFoods.length} entries
                  </span>
                </div>

                {todayFoods.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-white/10 p-4 text-center text-xs text-slate-500">
                    No food recorded yet. Add your first meal.
                  </p>
                ) : (
                  <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                    {todayFoods.map(food => (
                      <div
                        key={food.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#08111c] p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">
                            {food.name}
                          </p>
                          <p className="text-[9px] text-slate-500">
                            {food.quantity} {food.unit}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="whitespace-nowrap text-xs font-black text-emerald-300">
                            {food.protein} g
                          </span>

                          <button
                            type="button"
                            onClick={() => handleDeleteFood(food.id)}
                            aria-label={`Remove ${food.name}`}
                            className="text-slate-500 hover:text-red-400"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* NOTICE */}
        {notice && (
          <div className={`mb-5 rounded-xl border p-3 text-xs ${
            notice.type === 'success'
              ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
              : 'border-red-400/30 bg-red-400/10 text-red-300'
          }`}>
            {notice.message}
          </div>
        )}

        {/* RESEARCH NETWORK */}
        <section className={`${mobileTab === 'tree' ? 'block' : 'hidden'} mb-6 rounded-2xl border border-white/10 bg-[#081120]/95 p-4 sm:p-5 lg:block`}>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Brain size={17} className="text-cyan-300" />
                <h2 className="text-base font-black tracking-wider">
                  RESEARCH NETWORK
                </h2>
              </div>

              <p className="mt-1 text-[10px] text-slate-500">
                Select a node to inspect its specifications.
              </p>
            </div>

            <div className="relative w-full sm:w-52">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
              />

              <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search research..."
                className="w-full rounded-lg border border-white/10 bg-[#050914] py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-cyan-400/50"
              />
            </div>
          </div>

          {search.trim() ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredNodes.map(node => (
                <NodeCard
                  key={node.id}
                  node={node}
                  index={NODES.indexOf(node)}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="mx-auto max-w-[210px]">
                <NodeCard node={NODES[0]} index={0} />
              </div>

              <div className="flex justify-center">
                <div className="h-7 w-px bg-cyan-400/60" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <NodeCard node={NODES[1]} index={1} />
                <NodeCard node={NODES[2]} index={2} />
              </div>

              <div className="flex justify-center">
                <div className="h-7 w-px border-l border-dashed border-purple-400/60" />
              </div>

              <div className="mx-auto max-w-[210px]">
                <NodeCard node={NODES[3]} index={3} />
              </div>

              <div className="flex justify-center">
                <div className="h-7 w-px border-l border-dashed border-amber-400/60" />
              </div>

              <div className="mx-auto max-w-[210px]">
                <NodeCard node={NODES[4]} index={4} />
              </div>
            </div>
          )}
        </section>

        {/* SELECTED RESEARCH DETAILS */}
        <section className={`${mobileTab === 'details' ? 'block' : 'hidden'} rounded-2xl border border-cyan-400/20 bg-[#0b1424]/95 p-4 sm:p-5 lg:block`}>
          <div className="mb-4 flex items-center gap-2 text-cyan-400">
            <BookOpen size={17} />
            <span className="text-[10px] font-black tracking-[0.2em]">
              RESEARCH SPECIFICATIONS
            </span>
          </div>

          {(() => {
            const Icon = selectedNode.icon;
            const style = COLORS[selectedNode.color];

            return (
              <>
                <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl border ${style.border} ${style.bg} ${style.text}`}>
                  <Icon size={25} />
                </div>

                <p className={`text-[9px] font-black tracking-widest ${style.text}`}>
                  {selectedNode.category} / {selectedNode.rarity}
                </p>

                <h2 className="mt-1 text-xl font-black">
                  {selectedNode.title}
                </h2>

                <p className="mt-2 text-xs leading-6 text-slate-400">
                  {selectedNode.description}
                </p>

                <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
                  <p className="mb-3 text-[9px] font-black tracking-widest text-cyan-300">
                    RESEARCH OBJECTIVES
                  </p>

                  <ul className="space-y-2">
                    {selectedNode.details.map((detail, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-xs text-slate-300"
                      >
                        <Check size={13} className="text-cyan-400" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-4">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Research cost</span>
                    <b className="text-cyan-300">{selectedNode.cost} RP</b>
                  </div>

                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-slate-500">Available points</span>
                    <b>{researchPoints} RP</b>
                  </div>

                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-slate-500">Node status</span>
                    <b className={unlocked.has(selectedNode.id) ? 'text-emerald-300' : 'text-amber-300'}>
                      {unlocked.has(selectedNode.id) ? 'UNLOCKED' : 'LOCKED'}
                    </b>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleUnlock}
                  disabled={unlocked.has(selectedNode.id) || !canUnlock(selectedNode)}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-4 text-[10px] font-black tracking-widest ${
                    unlocked.has(selectedNode.id)
                      ? 'cursor-default border border-emerald-400/20 bg-emerald-400/10 text-emerald-300'
                      : canUnlock(selectedNode)
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-[#03101b]'
                        : 'cursor-not-allowed border border-white/10 bg-slate-800 text-slate-500'
                  }`}
                >
                  {unlocked.has(selectedNode.id)
                    ? <><Check size={16} /> RESEARCH UNLOCKED</>
                    : canUnlock(selectedNode)
                      ? <><Zap size={15} /> UNLOCK RESEARCH</>
                      : <><Lock size={15} /> {researchPoints < selectedNode.cost ? 'INSUFFICIENT POINTS' : 'PREREQUISITE REQUIRED'}</>
                  }
                </button>
              </>
            );
          })()}
        </section>

        <footer className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-5">
          <div className="flex items-center gap-2 text-[9px] font-bold tracking-widest text-slate-500">
            <FlaskConical size={14} className="text-cyan-400" />
            INNER AWAKENING • RESEARCH DIVISION
          </div>

          <span className="text-[9px] tracking-widest text-slate-600">
            KNOWLEDGE IS POWER
          </span>
        </footer>
      </div>
    </div>
  );
}