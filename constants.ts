


import { GameState, EquipmentSlot, SkillType } from './types';
import { BASE_PLAYER_HP } from './utils/mechanics';

export * from './data/translations';
export * from './data/items';
export * from './data/gameData';
export * from './data/achievements';
export * from './utils/mechanics';
export * from './utils/stats';

export const INITIAL_STATE: GameState = {
  skills: {
    [SkillType.Gathering]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Woodcutting]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Farming]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Combat]: { level: 1, xp: 0, maxXp: 100, points: 0 },
    [SkillType.Crafting]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Cooking]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Smithing]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Construction]: { level: 1, xp: 0, maxXp: 100 },
    [SkillType.Fishing]: { level: 1, xp: 0, maxXp: 100 },
  },
  inventory: [],
  equippedItems: {},
  itemLevels: {},
  buildings: {
    tent: 0,
    shed: 0,
    forge: 0,
    kitchen: 0,
    library: 0,
    shrine: 0
  },
  activeAction: null,
  activeActionStartTime: 0,
  actionProgress: 0,
  selectedFoodId: null,
  selectedBaitId: null,
  combat: {
    isActive: false,
    isResting: false,
    lastFoodTime: 0,
    enemyId: null,
    currentEnemyHp: 0,
    currentPlayerHp: BASE_PLAYER_HP,
    maxPlayerHp: BASE_PLAYER_HP,
    playerAction: 0,
    enemyAction: 0,
    log: [],
    buffs: []
  },
  combatUpgrades: ['core'],
  lastSaveTime: Date.now(),
  wallet: {
    gold: 0,
    gems: 0
  },
  cheats: {
    speedBoost: false
  },
  statistics: {
    startTime: Date.now(),
    totalPlaytime: 0,
    totalGoldEarned: 0,
    enemiesKilled: 0,
    itemsCrafted: 0,
    itemsGathered: 0,
    enemyKills: {},
    maxEnhanceLevel: 0
  },
  unlockedAchievements: []
} as GameState;
