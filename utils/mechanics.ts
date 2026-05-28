
import { Item } from '../types';

export const LEVEL_SCALING_FACTOR = 1.2;
export const BASE_XP_REQ = 100;
export const BASE_PLAYER_HP = 50;
export const BASE_PLAYER_ATK = 5;
export const BASE_PLAYER_DEF = 0;
export const BASE_PLAYER_ATK_INTERVAL = 1000; // 1 second

export const getXpForLevel = (level: number) => {
  return Math.floor(BASE_XP_REQ * Math.pow(LEVEL_SCALING_FACTOR, level - 1));
};

// --- Enhancement System Logic ---

export const getEnhanceMultiplier = (level: number) => {
  // Gain starts from level 1.
  if (level <= 0) return 1;
  return 1 + (level * 0.1) + (Math.pow(level, 1.8) * 0.02);
};

export const getEnhanceSuccessRate = (level: number) => {
  // 100% -> 90% -> 81% -> ...
  return Math.max(0.05, Math.pow(0.9, level));
};

export const getEnhanceCost = (item: Item, level: number) => {
  const baseGold = Math.floor(item.value * 0.5 * (level + 1));
  
  // Default material fallback based on value tier
  let matId = 'stone';
  let matCount = Math.floor(2 + level * 1.5);

  // ID-based matching for consistency/rarity
  const id = item.id.toLowerCase();
  
  if (id.includes('wood') || id.includes('club') || id.includes('pine') || id.includes('maple') || id.includes('oak')) matId = 'wood';
  else if (id.includes('stone')) matId = 'stone';
  else if (id.includes('copper')) matId = 'copperIngot';
  else if (id.includes('iron') || id.includes('steel')) matId = 'ironIngot';
  else if (id.includes('silver')) matId = 'silverIngot';
  else if (id.includes('gold')) matId = 'goldIngot';
  else if (id.includes('spirit')) matId = 'spiritWood';
  else if (id.includes('elder')) matId = 'elderWood';
  else if (id.includes('cloth')) matId = 'cotton';
  else if (id.includes('leather') || id.includes('swift') || id.includes('gloves') || id.includes('cloak')) matId = 'leather';
  else if (id.includes('bone') || id.includes('skeleton')) matId = 'bone';
  else if (id.includes('wolf')) matId = 'wolfFang';
  else if (id.includes('bear')) matId = 'bearFur';
  else if (id.includes('goblin')) matId = 'goblinEar';
  else if (id.includes('slime')) matId = 'slimeGel';
  else if (id.includes('bat')) matId = 'batWing';
  else if (id.includes('spider') || id.includes('silk')) matId = 'spiderSilk';
  else if (id.includes('boar') || id.includes('tusk')) matId = 'boarTusk';
  else if (id.includes('golem') || id.includes('heart')) matId = 'stoneHeart';
  else if (id.includes('ghost') || id.includes('ectoplasm')) matId = 'ectoplasm';
  else if (id.includes('ancient') || id.includes('essence') || id.includes('crit')) matId = 'essence';
  else {
      // Value fallback if name doesn't match
      if (item.value < 100) matId = 'wood';
      else if (item.value < 300) matId = 'stone';
      else if (item.value < 600) matId = 'copperIngot';
      else if (item.value < 1200) matId = 'ironIngot';
      else if (item.value < 2000) matId = 'silverIngot';
      else matId = 'essence';
  }

  return {
    gold: baseGold,
    materialId: matId,
    materialCount: matCount
  };
};
