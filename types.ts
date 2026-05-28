

export type Language = 'en' | 'zh';

export enum SkillType {
  Gathering = 'gathering',
  Woodcutting = 'woodcutting',
  Farming = 'farming',
  Combat = 'combat',
  Crafting = 'crafting',
  Cooking = 'cooking',
  Smithing = 'smithing',
  Construction = 'construction',
  Fishing = 'fishing'
}

export enum ItemType {
  Resource = 'resource',
  Equipment = 'equipment',
  Consumable = 'consumable',
  Currency = 'currency',
  Bait = 'bait'
}

export enum EquipmentSlot {
  Head = 'head',
  Body = 'body',
  Legs = 'legs',
  MainHand = 'mainHand', // Weapon or Tool
  OffHand = 'offHand',   // Shield
  Accessory = 'accessory'
}

export interface ItemStats {
  atk?: number;
  def?: number;
  hp?: number;
  speed?: number; // Flat speed rating (10 = +10% speed)
  atkSpd?: number; // Flat attack speed rating (10 = +10% atk freq)
  
  // Specific Efficiency Stats
  cookingSpeed?: number;
  miningSpeed?: number;
  woodSpeed?: number;
  farmSpeed?: number;
  constructSpeed?: number;
  craftSpeed?: number;
  smithingSpeed?: number;
  fishingSpeed?: number;
  fishingLuck?: number; // Acts as "Rare Item Chance"
  
  critChance?: number; // Flat % (5 = 5%)
  critDmg?: number; // Flat % bonus (base 150% + this)
  lifesteal?: number; // Flat HP per hit
  thorns?: number; // Flat Dmg returned on hit
  hpRegen?: number; // Flat HP per sec
  resourceSave?: number; // % chance to save input
  prodEfficiency?: number; // Global % speed bonus for non-combat skills
  luck?: number; // Drop rate bonus
  greed?: number; // Drop quantity bonus
  enhanceChance?: number; // % Multiplier to success rate (e.g., 10 = +10% success)
  xpBonus?: number; // % XP gain bonus
  dropRate?: number; // % Combat Drop Rate bonus

  // New Combat Stats
  dodge?: number; 
  block?: number; 
  defPen?: number; 
  healBonus?: number; 
  goldBonus?: number;
  hpPerKill?: number;
  gemChance?: number;
  
  // Economy/Utility
  shopDiscount?: number; 
  sellValue?: number;
  maxInventory?: number;
  offlineBonus?: number;

  // Special Talents
  lifestealPercent?: number; // Heal % of dmg dealt
  reflectPercent?: number; // Reflect % of dmg taken
  ignoreDefPercent?: number; // Ignore % of enemy def
  hpToAtkPercent?: number; // % of Max HP added to Atk
  critSpdBuff?: boolean; // Enable AtkSpd buff on Crit
  healOnDodge?: number; // Heal HP on successful dodge
}

export interface Item {
  id: string;
  type: ItemType;
  slot?: EquipmentSlot;
  icon: string; // Lucide icon name
  value: number;
  stats?: ItemStats;
  description?: string;
}

export interface ItemStack {
  itemId: string;
  count: number;
}

export interface SkillState {
  level: number;
  xp: number;
  maxXp: number;
  points?: number; // Upgrade points (mainly for combat)
}

export interface Enemy {
  id: string;
  nameKey: string;
  level: number;
  hp: number;
  atk: number;
  def: number;
  atkInterval: number; // ms between attacks (Base)
  xpReward: number;
  lootTable: { itemId: string; chance: number; amount: [number, number] }[];
}

export interface CombatBuff {
  id: string;
  type: 'atkSpd';
  value: number;
  expiresAt: number;
}

export interface CombatState {
  isActive: boolean;
  isResting: boolean; // New: Recovering after defeat
  lastFoodTime: number; // New: Timestamp for food cooldown
  enemyId: string | null;
  currentEnemyHp: number;
  currentPlayerHp: number;
  maxPlayerHp: number;
  
  // Real-time combat progress (0-100)
  playerAction: number;
  enemyAction: number;
  
  log: string[];
  buffs: CombatBuff[]; // Active combat buffs
}

export interface CombatUpgrade {
  id: string;
  parentIds?: string[]; // Supports multiple parents for merge branches
  autoUnlockReq?: string[]; // IDs required to auto-unlock this node
  nameKey: string;
  descriptionKey: string;
  icon: string;
  cost: number;
  category: 'core' | 'offense' | 'defense' | 'production' | 'special';
  // Visual position relative to center (0,0)
  x: number; 
  y: number;
  stats: ItemStats; // Reusing ItemStats structure
}

export interface Building {
  id: string;
  nameKey: string;
  descriptionKey: string;
  icon: string;
  // Function to calculate cost at a specific level
  getCost: (level: number) => ItemStack[];
  // Function to calculate stats at a specific level
  getStats: (level: number) => ItemStats;
  maxLevel: number;
}

export interface Statistics {
  startTime: number;
  totalPlaytime: number; // seconds
  totalGoldEarned: number;
  enemiesKilled: number;
  itemsCrafted: number;
  itemsGathered: number; // Includes farming/wood/mining
  enemyKills: Record<string, number>; // enemyId -> count
  maxEnhanceLevel: number;
}

export interface Achievement {
  id: string;
  category: 'skill' | 'combat' | 'wealth' | 'production' | 'general';
  icon: string;
  reward: { gems?: number; gold?: number };
  condition: (state: GameState) => boolean;
  getProgress?: (state: GameState) => { current: number; max: number };
  isHidden?: boolean; // Show ??? until unlocked
}

export interface GameState {
  skills: Record<SkillType, SkillState>;
  inventory: ItemStack[];
  equippedItems: Partial<Record<EquipmentSlot, string>>; // slot -> itemId
  itemLevels: Record<string, number>; // itemId -> enhancement level (Global for that item ID)
  buildings: Record<string, number>; // buildingId -> level
  activeAction: string | null; // ID of the action currently being performed
  activeActionStartTime: number;
  actionProgress?: number; // Percentage of action completion for UI
  selectedFoodId: string | null; // New: Selected food for combat
  selectedBaitId: string | null; // New: Selected bait for fishing
  combat: CombatState;
  combatUpgrades: string[]; // List of unlocked upgrade IDs
  lastSaveTime: number;
  wallet: {
    gold: number;
    gems: number;
  };
  cheats?: {
    speedBoost: boolean;
  };
  // New
  statistics: Statistics;
  unlockedAchievements: string[]; // List of Achievement IDs
}

export interface Action {
  id: string;
  skill: SkillType;
  nameKey: string;
  interval: number; // in ms
  xpReward: number;
  inputs?: ItemStack[]; // Items required to perform action
  outputs: { itemId: string; chance: number; amount: [number, number] }[]; // [min, max]
  levelReq: number;
  color: string;
}

export interface Translation {
  [key: string]: {
    en: string;
    zh: string;
  };
}
