

import { Action, Building, CombatUpgrade, Enemy, SkillType } from '../types';

export const BUILDINGS: Building[] = [
  {
    id: 'tent',
    nameKey: 'build_tent',
    descriptionKey: 'desc_build_tent',
    icon: 'Tent',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'wood', count: 10 + (level * 5) }, { itemId: 'stone', count: 5 + (level * 2) }],
    getStats: (level) => ({ hpRegen: level * 1 })
  },
  {
    id: 'shed',
    nameKey: 'build_shed',
    descriptionKey: 'desc_build_shed',
    icon: 'Warehouse',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'plank', count: 10 + (level * 10) }, { itemId: 'copperIngot', count: 5 + (level * 5) }],
    getStats: (level) => ({ resourceSave: level * 2 })
  },
  {
    id: 'forge',
    nameKey: 'build_forge',
    descriptionKey: 'desc_build_forge',
    icon: 'Anvil',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'stone', count: 50 + (level * 20) }, { itemId: 'ironIngot', count: 10 + (level * 5) }],
    getStats: (level) => ({ enhanceChance: level * 2 })
  },
  {
    id: 'kitchen',
    nameKey: 'build_kitchen',
    descriptionKey: 'desc_build_kitchen',
    icon: 'Utensils',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'wood', count: 100 + (level * 30) }, { itemId: 'copper', count: 20 + (level * 10) }],
    getStats: (level) => ({ cookingSpeed: level * 5 })
  },
  {
    id: 'library',
    nameKey: 'build_library',
    descriptionKey: 'desc_build_library',
    icon: 'BookOpen',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'mapleLog', count: 20 + (level * 10) }, { itemId: 'leather', count: 5 + (level * 2) }],
    getStats: (level) => ({ xpBonus: level * 2 })
  },
  {
    id: 'shrine',
    nameKey: 'build_shrine',
    descriptionKey: 'desc_build_shrine',
    icon: 'Sparkles',
    maxLevel: 10,
    getCost: (level) => [{ itemId: 'spiritWood', count: 10 + (level * 5) }, { itemId: 'goldIngot', count: 5 + (level * 2) }],
    getStats: (level) => ({ luck: level * 0.05 })
  }
];

export const ACTIONS: Action[] = [
  // Farming (1, 5, 10, 15, 20)
  { id: 'collect_eggs', skill: SkillType.Farming, nameKey: 'collect_eggs', interval: 3000, xpReward: 10, outputs: [{ itemId: 'egg', chance: 1, amount: [1, 2] }], levelReq: 1, color: 'bg-yellow-600' },
  { id: 'harvest_wheat', skill: SkillType.Farming, nameKey: 'harvest_wheat', interval: 4000, xpReward: 20, outputs: [{ itemId: 'wheat', chance: 1, amount: [1, 3] }], levelReq: 5, color: 'bg-yellow-700' },
  { id: 'harvest_cotton', skill: SkillType.Farming, nameKey: 'harvest_cotton', interval: 5000, xpReward: 30, outputs: [{ itemId: 'cotton', chance: 0.8, amount: [1, 2] }], levelReq: 10, color: 'bg-slate-300' },
  { id: 'harvest_carrots', skill: SkillType.Farming, nameKey: 'harvest_carrots', interval: 6000, xpReward: 45, outputs: [{ itemId: 'carrot', chance: 1, amount: [2, 4] }], levelReq: 15, color: 'bg-orange-600' },
  { id: 'pick_apples', skill: SkillType.Farming, nameKey: 'pick_apples', interval: 7000, xpReward: 60, outputs: [{ itemId: 'apple', chance: 1, amount: [1, 3] }], levelReq: 20, color: 'bg-red-500' },

  // Woodcutting (1, 5, 10, 15, 20, 25)
  { id: 'chop_oak', skill: SkillType.Woodcutting, nameKey: 'chop_oak', interval: 4000, xpReward: 15, outputs: [{ itemId: 'wood', chance: 1, amount: [1, 3] }], levelReq: 1, color: 'bg-amber-700' },
  { id: 'chop_pine', skill: SkillType.Woodcutting, nameKey: 'chop_pine', interval: 5500, xpReward: 30, outputs: [{ itemId: 'pineLog', chance: 0.8, amount: [1, 2] }], levelReq: 5, color: 'bg-emerald-800' }, 
  { id: 'chop_maple', skill: SkillType.Woodcutting, nameKey: 'chop_maple', interval: 7000, xpReward: 50, outputs: [{ itemId: 'mapleLog', chance: 0.7, amount: [1, 2] }], levelReq: 10, color: 'bg-orange-800' }, 
  { id: 'chop_oak_log', skill: SkillType.Woodcutting, nameKey: 'chop_oak', interval: 8000, xpReward: 65, outputs: [{ itemId: 'oakLog', chance: 0.6, amount: [1, 2] }], levelReq: 15, color: 'bg-amber-900' },
  { id: 'chop_spirit', skill: SkillType.Woodcutting, nameKey: 'chop_spirit', interval: 9000, xpReward: 80, outputs: [{ itemId: 'spiritWood', chance: 0.5, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-900' }, 
  { id: 'chop_elder', skill: SkillType.Woodcutting, nameKey: 'chop_elder', interval: 10000, xpReward: 100, outputs: [{ itemId: 'elderWood', chance: 0.4, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },

  // Mining (1, 5, 10, 15, 20)
  { id: 'mine_stone', skill: SkillType.Gathering, nameKey: 'mine_stone', interval: 3500, xpReward: 12, outputs: [{ itemId: 'stone', chance: 1, amount: [1, 3] }], levelReq: 1, color: 'bg-slate-600' },
  { id: 'mine_copper', skill: SkillType.Gathering, nameKey: 'mine_copper', interval: 5000, xpReward: 25, outputs: [{ itemId: 'copper', chance: 0.8, amount: [1, 2] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'mine_iron', skill: SkillType.Gathering, nameKey: 'mine_iron', interval: 6500, xpReward: 40, outputs: [{ itemId: 'iron', chance: 0.7, amount: [1, 2] }], levelReq: 10, color: 'bg-slate-500' },
  { id: 'mine_silver', skill: SkillType.Gathering, nameKey: 'mine_silver', interval: 8000, xpReward: 60, outputs: [{ itemId: 'silver', chance: 0.6, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'mine_gold', skill: SkillType.Gathering, nameKey: 'mine_gold', interval: 10000, xpReward: 90, outputs: [{ itemId: 'goldOre', chance: 0.5, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },

  // Cooking (1, 5, 10, 15, 20)
  { id: 'cook_fried_egg', skill: SkillType.Cooking, nameKey: 'cook_fried_egg', interval: 3000, xpReward: 15, inputs: [{ itemId: 'egg', count: 1 }], outputs: [{ itemId: 'friedEgg', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-yellow-400' },
  { id: 'cook_bread', skill: SkillType.Cooking, nameKey: 'cook_bread', interval: 5000, xpReward: 30, inputs: [{ itemId: 'wheat', count: 2 }], outputs: [{ itemId: 'bread', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-amber-200' },
  { id: 'cook_sugar', skill: SkillType.Cooking, nameKey: 'cook_sugar', interval: 4000, xpReward: 25, inputs: [{ itemId: 'wheat', count: 3 }], outputs: [{ itemId: 'sugar', chance: 1, amount: [1, 2] }], levelReq: 10, color: 'bg-white' },
  { id: 'cook_roast_pork', skill: SkillType.Cooking, nameKey: 'cook_roast_pork', interval: 6000, xpReward: 50, inputs: [{ itemId: 'boarMeat', count: 1 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'roastPork', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'cook_stew', skill: SkillType.Cooking, nameKey: 'cook_stew', interval: 8000, xpReward: 60, inputs: [{ itemId: 'carrot', count: 2 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'carrotStew', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-orange-500' },
  { id: 'cook_apple_pie', skill: SkillType.Cooking, nameKey: 'cook_apple_pie', interval: 10000, xpReward: 100, inputs: [{ itemId: 'apple', count: 2 }, { itemId: 'sugar', count: 1 }, { itemId: 'egg', count: 1 }], outputs: [{ itemId: 'applePie', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-red-400' },
  { id: 'cook_steamed_crab', skill: SkillType.Cooking, nameKey: 'cook_steamed_crab', interval: 12000, xpReward: 120, inputs: [{ itemId: 'crabMeat', count: 2 }], outputs: [{ itemId: 'steamedCrab', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-red-200' },

  // Crafting (Ordered by Level)
  // === LEVEL 1 ===
  { id: 'craft_stick', skill: SkillType.Crafting, nameKey: 'craft_stick', interval: 1000, xpReward: 5, inputs: [{ itemId: 'wood', count: 1 }], outputs: [{ itemId: 'stick', chance: 1, amount: [2, 2] }], levelReq: 1, color: 'bg-amber-700' },
  { id: 'craft_plank', skill: SkillType.Crafting, nameKey: 'craft_plank', interval: 2000, xpReward: 10, inputs: [{ itemId: 'wood', count: 2 }], outputs: [{ itemId: 'plank', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-amber-600' },
  { id: 'craft_stone_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_stone_pickaxe', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'stonePickaxe', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_stone_axe', skill: SkillType.Crafting, nameKey: 'craft_stone_axe', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'stoneAxe', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_stone_scythe', skill: SkillType.Crafting, nameKey: 'craft_stone_scythe', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'stoneScythe', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_stone_hammer', skill: SkillType.Crafting, nameKey: 'craft_stone_hammer', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'stoneHammer', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_stone_tongs', skill: SkillType.Crafting, nameKey: 'craft_stone_tongs', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'stoneTongs', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_stone_pan', skill: SkillType.Crafting, nameKey: 'craft_stone_pan', interval: 5000, xpReward: 50, inputs: [{ itemId: 'stone', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'stonePan', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-slate-700' },
  { id: 'craft_wooden_sword', skill: SkillType.Crafting, nameKey: 'craft_wooden_sword', interval: 3000, xpReward: 30, inputs: [{ itemId: 'wood', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'woodenSword', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-amber-800' },
  { id: 'craft_wooden_shield', skill: SkillType.Crafting, nameKey: 'craft_wooden_shield', interval: 4000, xpReward: 50, inputs: [{ itemId: 'plank', count: 3 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'woodenShield', chance: 1, amount: [1, 1] }], levelReq: 1, color: 'bg-amber-600' },

  // === LEVEL 5 ===
  { id: 'saw_pine', skill: SkillType.Crafting, nameKey: 'saw_pine', interval: 2500, xpReward: 20, inputs: [{ itemId: 'pineLog', count: 2 }], outputs: [{ itemId: 'pinePlank', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'smelt_copper', skill: SkillType.Crafting, nameKey: 'smelt_copper', interval: 4000, xpReward: 25, inputs: [{ itemId: 'copper', count: 2 }], outputs: [{ itemId: 'copperIngot', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-600' },
  { id: 'craft_copper_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_copper_pickaxe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'copperPickaxe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_copper_axe', skill: SkillType.Crafting, nameKey: 'craft_copper_axe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'copperAxe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_copper_scythe', skill: SkillType.Crafting, nameKey: 'craft_copper_scythe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'copperScythe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_copper_pan', skill: SkillType.Crafting, nameKey: 'craft_copper_pan', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'copperPan', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_copper_hammer', skill: SkillType.Crafting, nameKey: 'craft_copper_hammer', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'copperHammer', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_copper_tongs', skill: SkillType.Crafting, nameKey: 'craft_copper_tongs', interval: 8000, xpReward: 100, inputs: [{ itemId: 'copperIngot', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'copperTongs', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-orange-700' },
  { id: 'craft_pine_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_pine_pickaxe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'pinePlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'pinePickaxe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_pine_axe', skill: SkillType.Crafting, nameKey: 'craft_pine_axe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'pinePlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'pineAxe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_pine_scythe', skill: SkillType.Crafting, nameKey: 'craft_pine_scythe', interval: 8000, xpReward: 100, inputs: [{ itemId: 'pinePlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'pineScythe', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_pine_pan', skill: SkillType.Crafting, nameKey: 'craft_pine_pan', interval: 8000, xpReward: 100, inputs: [{ itemId: 'pinePlank', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'pinePan', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_pine_rod', skill: SkillType.Crafting, nameKey: 'craft_pine_rod', interval: 8000, xpReward: 100, inputs: [{ itemId: 'pinePlank', count: 3 }, { itemId: 'cotton', count: 3 }], outputs: [{ itemId: 'pineRod', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_wooden_tunic', skill: SkillType.Crafting, nameKey: 'craft_wooden_tunic', interval: 4000, xpReward: 50, inputs: [{ itemId: 'plank', count: 5 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'woodenTunic', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-amber-600' },
  { id: 'craft_pine_shield', skill: SkillType.Crafting, nameKey: 'craft_pine_shield', interval: 4000, xpReward: 50, inputs: [{ itemId: 'pinePlank', count: 3 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'pineShield', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_pine_tunic', skill: SkillType.Crafting, nameKey: 'craft_pine_tunic', interval: 4000, xpReward: 60, inputs: [{ itemId: 'pinePlank', count: 5 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'pineTunic', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-emerald-700' },
  { id: 'craft_winged_boots', skill: SkillType.Crafting, nameKey: 'craft_winged_boots', interval: 5000, xpReward: 70, inputs: [{ itemId: 'leather', count: 2 }, { itemId: 'batWing', count: 2 }], outputs: [{ itemId: 'wingedBoots', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-slate-700' },
  { id: 'craft_snake_boots', skill: SkillType.Crafting, nameKey: 'craft_snake_boots', interval: 5000, xpReward: 70, inputs: [{ itemId: 'leather', count: 2 }, { itemId: 'snakeSkin', count: 2 }], outputs: [{ itemId: 'snakeBoots', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-800' },
  // Moved Slime (Lvl 2 -> 5)
  { id: 'craft_slime_helmet', skill: SkillType.Crafting, nameKey: 'craft_slime_helmet', interval: 4000, xpReward: 40, inputs: [{ itemId: 'slimeGel', count: 5 }], outputs: [{ itemId: 'slimeHelmet', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-600' },
  { id: 'craft_slime_tunic', skill: SkillType.Crafting, nameKey: 'craft_slime_tunic', interval: 4000, xpReward: 40, inputs: [{ itemId: 'slimeGel', count: 8 }], outputs: [{ itemId: 'slimeTunic', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-600' },
  { id: 'craft_slime_boots', skill: SkillType.Crafting, nameKey: 'craft_slime_boots', interval: 4000, xpReward: 40, inputs: [{ itemId: 'slimeGel', count: 4 }], outputs: [{ itemId: 'slimeBoots', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-600' },
  // Goblin (Lvl 5)
  { id: 'craft_goblin_dagger', skill: SkillType.Crafting, nameKey: 'craft_goblin_dagger', interval: 6000, xpReward: 60, inputs: [{ itemId: 'goblinEar', count: 3 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'goblinDagger', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-800' },
  { id: 'craft_goblin_shield', skill: SkillType.Crafting, nameKey: 'craft_goblin_shield', interval: 6000, xpReward: 60, inputs: [{ itemId: 'goblinEar', count: 4 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'goblinShield', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-800' },
  { id: 'craft_goblin_boots', skill: SkillType.Crafting, nameKey: 'craft_goblin_boots', interval: 6000, xpReward: 60, inputs: [{ itemId: 'goblinEar', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'goblinBoots', chance: 1, amount: [1, 1] }], levelReq: 5, color: 'bg-green-800' },

  // === LEVEL 10 ===
  { id: 'saw_maple', skill: SkillType.Crafting, nameKey: 'saw_maple', interval: 3500, xpReward: 35, inputs: [{ itemId: 'mapleLog', count: 2 }], outputs: [{ itemId: 'maplePlank', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  { id: 'smelt_iron', skill: SkillType.Crafting, nameKey: 'smelt_iron', interval: 5000, xpReward: 40, inputs: [{ itemId: 'iron', count: 2 }], outputs: [{ itemId: 'ironIngot', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-400' },
  { id: 'craft_iron_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_iron_pickaxe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'ironIngot', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'ironPickaxe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-600' },
  { id: 'craft_iron_axe', skill: SkillType.Crafting, nameKey: 'craft_iron_axe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'ironIngot', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'ironAxe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-600' },
  { id: 'craft_iron_scythe', skill: SkillType.Crafting, nameKey: 'craft_iron_scythe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'ironIngot', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'ironScythe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-600' },
  { id: 'craft_frying_pan', skill: SkillType.Crafting, nameKey: 'craft_frying_pan', interval: 10000, xpReward: 150, inputs: [{ itemId: 'ironIngot', count: 3 }], outputs: [{ itemId: 'fryingPan', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-500' },
  { id: 'craft_iron_hammer', skill: SkillType.Crafting, nameKey: 'craft_iron_hammer', interval: 12000, xpReward: 200, inputs: [{ itemId: 'ironIngot', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'ironHammer', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-600' },
  { id: 'craft_iron_tongs', skill: SkillType.Crafting, nameKey: 'craft_iron_tongs', interval: 12000, xpReward: 200, inputs: [{ itemId: 'ironIngot', count: 3 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'ironTongs', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-600' },
  { id: 'craft_maple_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_maple_pickaxe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'maplePlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'maplePickaxe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  { id: 'craft_maple_axe', skill: SkillType.Crafting, nameKey: 'craft_maple_axe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'maplePlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'mapleAxe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  { id: 'craft_maple_scythe', skill: SkillType.Crafting, nameKey: 'craft_maple_scythe', interval: 12000, xpReward: 200, inputs: [{ itemId: 'maplePlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'mapleScythe', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  { id: 'craft_maple_pan', skill: SkillType.Crafting, nameKey: 'craft_maple_pan', interval: 12000, xpReward: 200, inputs: [{ itemId: 'maplePlank', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'maplePan', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  { id: 'craft_maple_rod', skill: SkillType.Crafting, nameKey: 'craft_maple_rod', interval: 12000, xpReward: 200, inputs: [{ itemId: 'maplePlank', count: 3 }, { itemId: 'spiderSilk', count: 2 }], outputs: [{ itemId: 'mapleRod', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-orange-700' },
  // Wolf (Lvl 10)
  { id: 'craft_wolf_helmet', skill: SkillType.Crafting, nameKey: 'craft_wolf_helmet', interval: 10000, xpReward: 150, inputs: [{ itemId: 'wolfFang', count: 3 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'wolfHelmet', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-700' },
  { id: 'craft_wolf_tunic', skill: SkillType.Crafting, nameKey: 'craft_wolf_tunic', interval: 10000, xpReward: 150, inputs: [{ itemId: 'wolfFang', count: 5 }, { itemId: 'leather', count: 3 }], outputs: [{ itemId: 'wolfTunic', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-700' },
  { id: 'craft_wolf_boots', skill: SkillType.Crafting, nameKey: 'craft_wolf_boots', interval: 10000, xpReward: 150, inputs: [{ itemId: 'wolfFang', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'wolfBoots', chance: 1, amount: [1, 1] }], levelReq: 10, color: 'bg-slate-700' },

  // === LEVEL 15 ===
  { id: 'saw_oak', skill: SkillType.Crafting, nameKey: 'saw_oak', interval: 4500, xpReward: 50, inputs: [{ itemId: 'oakLog', count: 2 }], outputs: [{ itemId: 'oakPlank', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'smelt_silver', skill: SkillType.Crafting, nameKey: 'smelt_silver', interval: 7000, xpReward: 65, inputs: [{ itemId: 'silver', count: 2 }], outputs: [{ itemId: 'silverIngot', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-200' },
  { id: 'craft_silver_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_silver_pickaxe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'silverIngot', count: 5 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'silverPickaxe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_silver_axe', skill: SkillType.Crafting, nameKey: 'craft_silver_axe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'silverIngot', count: 5 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'silverAxe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_silver_scythe', skill: SkillType.Crafting, nameKey: 'craft_silver_scythe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'silverIngot', count: 5 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'silverScythe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_silver_pan', skill: SkillType.Crafting, nameKey: 'craft_silver_pan', interval: 14000, xpReward: 300, inputs: [{ itemId: 'silverIngot', count: 3 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'silverPan', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_silver_hammer', skill: SkillType.Crafting, nameKey: 'craft_silver_hammer', interval: 16000, xpReward: 350, inputs: [{ itemId: 'silverIngot', count: 5 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'silverHammer', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_silver_tongs', skill: SkillType.Crafting, nameKey: 'craft_silver_tongs', interval: 16000, xpReward: 350, inputs: [{ itemId: 'silverIngot', count: 3 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'silverTongs', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-300' },
  { id: 'craft_oak_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_oak_pickaxe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'oakPlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'oakPickaxe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_oak_axe', skill: SkillType.Crafting, nameKey: 'craft_oak_axe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'oakPlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'oakAxe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_oak_scythe', skill: SkillType.Crafting, nameKey: 'craft_oak_scythe', interval: 16000, xpReward: 350, inputs: [{ itemId: 'oakPlank', count: 5 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'oakScythe', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_oak_pan', skill: SkillType.Crafting, nameKey: 'craft_oak_pan', interval: 16000, xpReward: 350, inputs: [{ itemId: 'oakPlank', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'oakPan', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_oak_rod', skill: SkillType.Crafting, nameKey: 'craft_oak_rod', interval: 16000, xpReward: 350, inputs: [{ itemId: 'oakPlank', count: 3 }, { itemId: 'spiderSilk', count: 4 }], outputs: [{ itemId: 'oakRod', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  // Bone (Lvl 15)
  { id: 'craft_bone_tunic', skill: SkillType.Crafting, nameKey: 'craft_bone_tunic', interval: 14000, xpReward: 250, inputs: [{ itemId: 'bone', count: 10 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'boneTunic', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-200' },
  { id: 'craft_bone_boots', skill: SkillType.Crafting, nameKey: 'craft_bone_boots', interval: 14000, xpReward: 250, inputs: [{ itemId: 'bone', count: 6 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'boneBoots', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-200' },
  { id: 'craft_bone_shield', skill: SkillType.Crafting, nameKey: 'craft_bone_shield', interval: 14000, xpReward: 250, inputs: [{ itemId: 'bone', count: 8 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'boneShield', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-200' },
  { id: 'craft_bone_sword', skill: SkillType.Crafting, nameKey: 'craft_bone_sword', interval: 14000, xpReward: 250, inputs: [{ itemId: 'bone', count: 8 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'boneSword', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-slate-200' },
  // Boar (Lvl 12 -> 15)
  { id: 'craft_boar_helm', skill: SkillType.Crafting, nameKey: 'craft_boar_helm', interval: 11000, xpReward: 180, inputs: [{ itemId: 'boarTusk', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'boarHelm', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_boar_armor', skill: SkillType.Crafting, nameKey: 'craft_boar_armor', interval: 11000, xpReward: 180, inputs: [{ itemId: 'boarTusk', count: 4 }, { itemId: 'leather', count: 4 }], outputs: [{ itemId: 'boarArmor', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },
  { id: 'craft_boar_boots', skill: SkillType.Crafting, nameKey: 'craft_boar_boots', interval: 11000, xpReward: 180, inputs: [{ itemId: 'boarTusk', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'boarBoots', chance: 1, amount: [1, 1] }], levelReq: 15, color: 'bg-amber-800' },

  // === LEVEL 20 ===
  { id: 'saw_spirit', skill: SkillType.Crafting, nameKey: 'saw_spirit', interval: 5500, xpReward: 70, inputs: [{ itemId: 'spiritWood', count: 2 }], outputs: [{ itemId: 'spiritPlank', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  { id: 'smelt_gold', skill: SkillType.Crafting, nameKey: 'smelt_gold', interval: 9000, xpReward: 100, inputs: [{ itemId: 'goldOre', count: 2 }], outputs: [{ itemId: 'goldIngot', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-400' },
  { id: 'craft_gold_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_gold_pickaxe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'goldIngot', count: 5 }, { itemId: 'plank', count: 3 }], outputs: [{ itemId: 'goldPickaxe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },
  { id: 'craft_gold_axe', skill: SkillType.Crafting, nameKey: 'craft_gold_axe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'goldIngot', count: 5 }, { itemId: 'plank', count: 3 }], outputs: [{ itemId: 'goldAxe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },
  { id: 'craft_gold_scythe', skill: SkillType.Crafting, nameKey: 'craft_gold_scythe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'goldIngot', count: 5 }, { itemId: 'plank', count: 3 }], outputs: [{ itemId: 'goldScythe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },
  { id: 'craft_chef_knife', skill: SkillType.Crafting, nameKey: 'craft_chef_knife', interval: 20000, xpReward: 500, inputs: [{ itemId: 'silverIngot', count: 3 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'chefKnife', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-300' },
  { id: 'craft_gold_hammer', skill: SkillType.Crafting, nameKey: 'craft_gold_hammer', interval: 22000, xpReward: 550, inputs: [{ itemId: 'goldIngot', count: 5 }, { itemId: 'plank', count: 3 }], outputs: [{ itemId: 'goldHammer', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },
  { id: 'craft_gold_tongs', skill: SkillType.Crafting, nameKey: 'craft_gold_tongs', interval: 22000, xpReward: 550, inputs: [{ itemId: 'goldIngot', count: 3 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'goldTongs', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-yellow-500' },
  { id: 'craft_spirit_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_spirit_pickaxe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'spiritPlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'spiritPickaxe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  { id: 'craft_spirit_axe', skill: SkillType.Crafting, nameKey: 'craft_spirit_axe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'spiritPlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'spiritAxe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  { id: 'craft_spirit_scythe', skill: SkillType.Crafting, nameKey: 'craft_spirit_scythe', interval: 22000, xpReward: 550, inputs: [{ itemId: 'spiritPlank', count: 5 }, { itemId: 'stick', count: 3 }], outputs: [{ itemId: 'spiritScythe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  { id: 'craft_spirit_pan', skill: SkillType.Crafting, nameKey: 'craft_spirit_pan', interval: 22000, xpReward: 550, inputs: [{ itemId: 'spiritPlank', count: 3 }, { itemId: 'stick', count: 1 }], outputs: [{ itemId: 'spiritPan', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  { id: 'craft_spirit_rod', skill: SkillType.Crafting, nameKey: 'craft_spirit_rod', interval: 22000, xpReward: 550, inputs: [{ itemId: 'spiritPlank', count: 3 }, { itemId: 'spiderSilk', count: 6 }], outputs: [{ itemId: 'spiritRod', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-purple-800' },
  // Bear (Lvl 18 -> 20)
  { id: 'craft_bear_helmet', skill: SkillType.Crafting, nameKey: 'craft_bear_helmet', interval: 18000, xpReward: 400, inputs: [{ itemId: 'bearFur', count: 3 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'bearHelmet', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-amber-900' },
  { id: 'craft_bear_boots', skill: SkillType.Crafting, nameKey: 'craft_bear_boots', interval: 18000, xpReward: 400, inputs: [{ itemId: 'bearFur', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'bearBoots', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-amber-900' },
  { id: 'craft_bear_gloves', skill: SkillType.Crafting, nameKey: 'craft_bear_gloves', interval: 18000, xpReward: 400, inputs: [{ itemId: 'bearFur', count: 2 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'bearGloves', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-amber-900' },
  // Bat (Lvl 18 -> 20)
  { id: 'craft_bat_mask', skill: SkillType.Crafting, nameKey: 'craft_bat_mask', interval: 18000, xpReward: 400, inputs: [{ itemId: 'batWing', count: 4 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'batMask', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-800' },
  { id: 'craft_bat_cloak', skill: SkillType.Crafting, nameKey: 'craft_bat_cloak', interval: 18000, xpReward: 400, inputs: [{ itemId: 'batWing', count: 6 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'batCloak', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-800' },
  { id: 'craft_bat_boots', skill: SkillType.Crafting, nameKey: 'craft_bat_boots', interval: 18000, xpReward: 400, inputs: [{ itemId: 'batWing', count: 2 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'batBoots', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-800' },
  // Spider (Lvl 20)
  { id: 'craft_spider_hood', skill: SkillType.Crafting, nameKey: 'craft_spider_hood', interval: 20000, xpReward: 500, inputs: [{ itemId: 'spiderSilk', count: 5 }], outputs: [{ itemId: 'spiderHood', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-500' },
  { id: 'craft_spider_robe', skill: SkillType.Crafting, nameKey: 'craft_spider_robe', interval: 20000, xpReward: 500, inputs: [{ itemId: 'spiderSilk', count: 8 }], outputs: [{ itemId: 'spiderRobe', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-500' },
  { id: 'craft_spider_gloves', skill: SkillType.Crafting, nameKey: 'craft_spider_gloves', interval: 20000, xpReward: 500, inputs: [{ itemId: 'spiderSilk', count: 3 }], outputs: [{ itemId: 'spiderGloves', chance: 1, amount: [1, 1] }], levelReq: 20, color: 'bg-slate-500' },

  // === LEVEL 25 ===
  { id: 'saw_elder', skill: SkillType.Crafting, nameKey: 'saw_elder', interval: 6500, xpReward: 100, inputs: [{ itemId: 'elderWood', count: 2 }], outputs: [{ itemId: 'elderPlank', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-900' },
  { id: 'craft_steel_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_steel_pickaxe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 20 }, { itemId: 'plank', count: 5 }], outputs: [{ itemId: 'steelPickaxe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_steel_axe', skill: SkillType.Crafting, nameKey: 'craft_steel_axe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 20 }, { itemId: 'plank', count: 5 }], outputs: [{ itemId: 'steelAxe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_steel_scythe', skill: SkillType.Crafting, nameKey: 'craft_steel_scythe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 20 }, { itemId: 'plank', count: 5 }], outputs: [{ itemId: 'steelScythe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_steel_pan', skill: SkillType.Crafting, nameKey: 'craft_steel_pan', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 15 }, { itemId: 'plank', count: 3 }], outputs: [{ itemId: 'steelPan', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_steel_hammer', skill: SkillType.Crafting, nameKey: 'craft_steel_hammer', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 20 }, { itemId: 'plank', count: 5 }], outputs: [{ itemId: 'steelHammer', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_steel_tongs', skill: SkillType.Crafting, nameKey: 'craft_steel_tongs', interval: 30000, xpReward: 800, inputs: [{ itemId: 'ironIngot', count: 15 }, { itemId: 'leather', count: 5 }], outputs: [{ itemId: 'steelTongs', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-slate-800' },
  { id: 'craft_elder_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_elder_pickaxe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'elderPlank', count: 10 }, { itemId: 'stick', count: 5 }], outputs: [{ itemId: 'elderPickaxe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },
  { id: 'craft_elder_axe', skill: SkillType.Crafting, nameKey: 'craft_elder_axe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'elderPlank', count: 10 }, { itemId: 'stick', count: 5 }], outputs: [{ itemId: 'elderAxe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },
  { id: 'craft_elder_scythe', skill: SkillType.Crafting, nameKey: 'craft_elder_scythe', interval: 30000, xpReward: 800, inputs: [{ itemId: 'elderPlank', count: 10 }, { itemId: 'stick', count: 5 }], outputs: [{ itemId: 'elderScythe', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },
  { id: 'craft_elder_pan', skill: SkillType.Crafting, nameKey: 'craft_elder_pan', interval: 30000, xpReward: 800, inputs: [{ itemId: 'elderPlank', count: 6 }, { itemId: 'stick', count: 2 }], outputs: [{ itemId: 'elderPan', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },
  { id: 'craft_elder_rod', skill: SkillType.Crafting, nameKey: 'craft_elder_rod', interval: 30000, xpReward: 800, inputs: [{ itemId: 'elderPlank', count: 6 }, { itemId: 'spiderSilk', count: 8 }], outputs: [{ itemId: 'elderRod', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-950' },
  // Snake (Lvl 22 -> 25)
  { id: 'craft_snake_helmet', skill: SkillType.Crafting, nameKey: 'craft_snake_helmet', interval: 24000, xpReward: 600, inputs: [{ itemId: 'snakeSkin', count: 3 }, { itemId: 'leather', count: 1 }], outputs: [{ itemId: 'snakeHelmet', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-600' },
  { id: 'craft_snake_armor', skill: SkillType.Crafting, nameKey: 'craft_snake_armor', interval: 24000, xpReward: 600, inputs: [{ itemId: 'snakeSkin', count: 6 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'snakeArmor', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-emerald-600' },
  // Crab (Lvl 23 -> 25)
  { id: 'craft_crab_armor', skill: SkillType.Crafting, nameKey: 'craft_crab_armor', interval: 25000, xpReward: 650, inputs: [{ itemId: 'crabShell', count: 8 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'crabArmor', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-orange-500' },
  { id: 'craft_crab_boots', skill: SkillType.Crafting, nameKey: 'craft_crab_boots', interval: 25000, xpReward: 650, inputs: [{ itemId: 'crabShell', count: 4 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'crabBoots', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-orange-500' },
  { id: 'craft_crab_shield', skill: SkillType.Crafting, nameKey: 'craft_crab_shield', interval: 25000, xpReward: 650, inputs: [{ itemId: 'crabShell', count: 6 }, { itemId: 'plank', count: 2 }], outputs: [{ itemId: 'crabShield', chance: 1, amount: [1, 1] }], levelReq: 25, color: 'bg-orange-500' },

  // === LEVEL 30 ===
  // Living (Lvl 26 -> 30)
  { id: 'craft_living_helm', skill: SkillType.Crafting, nameKey: 'craft_living_helm', interval: 28000, xpReward: 750, inputs: [{ itemId: 'livingBranch', count: 4 }, { itemId: 'spiritWood', count: 2 }], outputs: [{ itemId: 'livingHelm', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-emerald-500' },
  { id: 'craft_living_armor', skill: SkillType.Crafting, nameKey: 'craft_living_armor', interval: 28000, xpReward: 750, inputs: [{ itemId: 'livingBranch', count: 8 }, { itemId: 'spiritWood', count: 4 }], outputs: [{ itemId: 'livingArmor', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-emerald-500' },
  { id: 'craft_living_boots', skill: SkillType.Crafting, nameKey: 'craft_living_boots', interval: 28000, xpReward: 750, inputs: [{ itemId: 'livingBranch', count: 4 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'livingBoots', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-emerald-500' },
  // Obsidian (Lvl 28 -> 30)
  { id: 'craft_obsidian_helmet', skill: SkillType.Crafting, nameKey: 'craft_obsidian_helmet', interval: 32000, xpReward: 900, inputs: [{ itemId: 'obsidian', count: 5 }, { itemId: 'ironIngot', count: 2 }], outputs: [{ itemId: 'obsidianHelmet', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-purple-950' },
  { id: 'craft_obsidian_armor', skill: SkillType.Crafting, nameKey: 'craft_obsidian_armor', interval: 32000, xpReward: 900, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'ironIngot', count: 4 }], outputs: [{ itemId: 'obsidianArmor', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-purple-950' },
  { id: 'craft_obsidian_boots', skill: SkillType.Crafting, nameKey: 'craft_obsidian_boots', interval: 32000, xpReward: 900, inputs: [{ itemId: 'obsidian', count: 5 }, { itemId: 'leather', count: 2 }], outputs: [{ itemId: 'obsidianBoots', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-purple-950' },
  // Ghost (Lvl 30)
  { id: 'craft_spectral_hood', skill: SkillType.Crafting, nameKey: 'craft_spectral_hood', interval: 35000, xpReward: 1000, inputs: [{ itemId: 'ectoplasm', count: 8 }, { itemId: 'silkRobe', count: 1 }], outputs: [{ itemId: 'spectralHood', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-cyan-300' },
  { id: 'craft_spectral_robes', skill: SkillType.Crafting, nameKey: 'craft_spectral_robes', interval: 35000, xpReward: 1000, inputs: [{ itemId: 'ectoplasm', count: 12 }, { itemId: 'silkRobe', count: 1 }], outputs: [{ itemId: 'spectralRobes', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-cyan-300' },
  // Feather (Lvl 30)
  { id: 'craft_feather_robes', skill: SkillType.Crafting, nameKey: 'craft_feather_robes', interval: 35000, xpReward: 950, inputs: [{ itemId: 'feather', count: 20 }, { itemId: 'spiderSilk', count: 5 }], outputs: [{ itemId: 'featherRobes', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-sky-200' },
  { id: 'craft_feather_boots', skill: SkillType.Crafting, nameKey: 'craft_feather_boots', interval: 35000, xpReward: 950, inputs: [{ itemId: 'feather', count: 10 }, { itemId: 'leather', count: 4 }], outputs: [{ itemId: 'featherBoots', chance: 1, amount: [1, 1] }], levelReq: 30, color: 'bg-sky-200' },

  // === LEVEL 35 (New High Tier) ===
  // Obsidian Tools
  { id: 'craft_obsidian_pickaxe', skill: SkillType.Crafting, nameKey: 'craft_obsidian_pickaxe', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'elderPlank', count: 5 }], outputs: [{ itemId: 'obsidianPickaxe', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  { id: 'craft_obsidian_axe', skill: SkillType.Crafting, nameKey: 'craft_obsidian_axe', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'elderPlank', count: 5 }], outputs: [{ itemId: 'obsidianAxe', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  { id: 'craft_obsidian_scythe', skill: SkillType.Crafting, nameKey: 'craft_obsidian_scythe', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'elderPlank', count: 5 }], outputs: [{ itemId: 'obsidianScythe', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  { id: 'craft_obsidian_hammer', skill: SkillType.Crafting, nameKey: 'craft_obsidian_hammer', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'elderPlank', count: 5 }], outputs: [{ itemId: 'obsidianHammer', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  { id: 'craft_obsidian_rod', skill: SkillType.Crafting, nameKey: 'craft_obsidian_rod', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 8 }, { itemId: 'spiderSilk', count: 10 }], outputs: [{ itemId: 'obsidianRod', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  
  // Crystal Set
  { id: 'craft_crystal_helm', skill: SkillType.Crafting, nameKey: 'craft_crystal_helm', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'essence', count: 10 }, { itemId: 'goldIngot', count: 5 }], outputs: [{ itemId: 'crystalHelm', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-cyan-200' },
  { id: 'craft_crystal_armor', skill: SkillType.Crafting, nameKey: 'craft_crystal_armor', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'essence', count: 20 }, { itemId: 'goldIngot', count: 10 }], outputs: [{ itemId: 'crystalArmor', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-cyan-200' },
  { id: 'craft_crystal_boots', skill: SkillType.Crafting, nameKey: 'craft_crystal_boots', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'essence', count: 10 }, { itemId: 'leather', count: 5 }], outputs: [{ itemId: 'crystalBoots', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-cyan-200' },
  { id: 'craft_crystal_shield', skill: SkillType.Crafting, nameKey: 'craft_crystal_shield', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'essence', count: 15 }, { itemId: 'ironIngot', count: 5 }], outputs: [{ itemId: 'crystalShield', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-cyan-200' },

  // Warlord Set
  { id: 'craft_warlord_helm', skill: SkillType.Crafting, nameKey: 'craft_warlord_helm', interval: 42000, xpReward: 1400, inputs: [{ itemId: 'boarTusk', count: 5 }, { itemId: 'ironIngot', count: 5 }], outputs: [{ itemId: 'warlordHelm', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-red-800' },
  { id: 'craft_warlord_plate', skill: SkillType.Crafting, nameKey: 'craft_warlord_plate', interval: 42000, xpReward: 1400, inputs: [{ itemId: 'bearFur', count: 10 }, { itemId: 'ironIngot', count: 10 }], outputs: [{ itemId: 'warlordPlate', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-red-800' },
  { id: 'craft_warlord_boots', skill: SkillType.Crafting, nameKey: 'craft_warlord_boots', interval: 42000, xpReward: 1400, inputs: [{ itemId: 'wolfFang', count: 5 }, { itemId: 'leather', count: 5 }], outputs: [{ itemId: 'warlordBoots', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-red-800' },

  // New Weapons
  { id: 'craft_obsidian_sword', skill: SkillType.Crafting, nameKey: 'craft_obsidian_sword', interval: 40000, xpReward: 1300, inputs: [{ itemId: 'obsidian', count: 15 }, { itemId: 'goldIngot', count: 2 }], outputs: [{ itemId: 'obsidianSword', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-purple-950' },
  { id: 'craft_crystal_sword', skill: SkillType.Crafting, nameKey: 'craft_crystal_sword', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'essence', count: 10 }, { itemId: 'goldIngot', count: 5 }], outputs: [{ itemId: 'crystalSword', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-cyan-200' },
  { id: 'craft_elder_bow', skill: SkillType.Crafting, nameKey: 'craft_elder_bow', interval: 42000, xpReward: 1400, inputs: [{ itemId: 'elderWood', count: 20 }, { itemId: 'spiderSilk', count: 10 }], outputs: [{ itemId: 'elderBow', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-emerald-900' },
  { id: 'craft_warlord_axe', skill: SkillType.Crafting, nameKey: 'craft_warlord_axe', interval: 42000, xpReward: 1400, inputs: [{ itemId: 'ironIngot', count: 10 }, { itemId: 'wolfFang', count: 10 }], outputs: [{ itemId: 'warlordAxe', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-red-800' },

  // === LEVEL 40 ===
  // Phantom Set
  { id: 'craft_phantom_mask', skill: SkillType.Crafting, nameKey: 'craft_phantom_mask', interval: 50000, xpReward: 2000, inputs: [{ itemId: 'ectoplasm', count: 15 }, { itemId: 'obsidian', count: 5 }], outputs: [{ itemId: 'phantomMask', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-indigo-900' },
  { id: 'craft_phantom_cloak', skill: SkillType.Crafting, nameKey: 'craft_phantom_cloak', interval: 50000, xpReward: 2000, inputs: [{ itemId: 'ectoplasm', count: 25 }, { itemId: 'silkRobe', count: 1 }], outputs: [{ itemId: 'phantomCloak', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-indigo-900' },
  { id: 'craft_phantom_boots', skill: SkillType.Crafting, nameKey: 'craft_phantom_boots', interval: 50000, xpReward: 2000, inputs: [{ itemId: 'ectoplasm', count: 10 }, { itemId: 'leather', count: 5 }], outputs: [{ itemId: 'phantomBoots', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-indigo-900' },
  { id: 'craft_phantom_blade', skill: SkillType.Crafting, nameKey: 'craft_phantom_blade', interval: 50000, xpReward: 2000, inputs: [{ itemId: 'ectoplasm', count: 20 }, { itemId: 'ironIngot', count: 10 }], outputs: [{ itemId: 'phantomBlade', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-indigo-900' },

  // Titan Gear
  { id: 'craft_titan_maul', skill: SkillType.Crafting, nameKey: 'craft_titan_maul', interval: 55000, xpReward: 2500, inputs: [{ itemId: 'stoneHeart', count: 5 }, { itemId: 'obsidian', count: 20 }], outputs: [{ itemId: 'titanMaul', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-stone-800' },

  // Accessories
  { id: 'craft_royal_crown', skill: SkillType.Crafting, nameKey: 'craft_royal_crown', interval: 60000, xpReward: 3000, inputs: [{ itemId: 'goldIngot', count: 50 }, { itemId: 'essence', count: 10 }], outputs: [{ itemId: 'royalCrown', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-yellow-500' },
  { id: 'craft_vampire_fangs', skill: SkillType.Crafting, nameKey: 'craft_vampire_fangs', interval: 48000, xpReward: 1800, inputs: [{ itemId: 'batWing', count: 20 }, { itemId: 'wolfFang', count: 20 }], outputs: [{ itemId: 'vampireFangs', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-red-900' },
  { id: 'craft_titan_heart', skill: SkillType.Crafting, nameKey: 'craft_titan_heart', interval: 55000, xpReward: 2500, inputs: [{ itemId: 'stoneHeart', count: 10 }, { itemId: 'essence', count: 10 }], outputs: [{ itemId: 'titanHeart', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-stone-800' },
  { id: 'craft_nature_grasp', skill: SkillType.Crafting, nameKey: 'craft_nature_grasp', interval: 45000, xpReward: 1500, inputs: [{ itemId: 'livingBranch', count: 20 }, { itemId: 'elderWood', count: 20 }], outputs: [{ itemId: 'natureGrasp', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-green-700' },
  
  // Rings
  { id: 'craft_scholar_ring', skill: SkillType.Crafting, nameKey: 'craft_scholar_ring', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'goldIngot', count: 10 }, { itemId: 'mapleLog', count: 50 }], outputs: [{ itemId: 'scholarRing', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-blue-300' },
  { id: 'craft_berserker_ring', skill: SkillType.Crafting, nameKey: 'craft_berserker_ring', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'ironIngot', count: 20 }, { itemId: 'boarTusk', count: 10 }], outputs: [{ itemId: 'berserkerRing', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-red-600' },
  { id: 'craft_guardian_ring', skill: SkillType.Crafting, nameKey: 'craft_guardian_ring', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'obsidian', count: 10 }, { itemId: 'stone', count: 100 }], outputs: [{ itemId: 'guardianRing', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-stone-500' },
  { id: 'craft_merchant_ring', skill: SkillType.Crafting, nameKey: 'craft_merchant_ring', interval: 50000, xpReward: 2000, inputs: [{ itemId: 'goldIngot', count: 30 }], outputs: [{ itemId: 'merchantRing', chance: 1, amount: [1, 1] }], levelReq: 40, color: 'bg-yellow-300' },
  { id: 'craft_fisher_ring', skill: SkillType.Crafting, nameKey: 'craft_fisher_ring', interval: 40000, xpReward: 1200, inputs: [{ itemId: 'silverIngot', count: 10 }, { itemId: 'crabShell', count: 20 }], outputs: [{ itemId: 'fisherRing', chance: 1, amount: [1, 1] }], levelReq: 35, color: 'bg-blue-500' },
];

export const ENEMIES: Enemy[] = [
  { id: 'slime', nameKey: 'slime', level: 1, hp: 30, atk: 3, def: 0, atkInterval: 2000, xpReward: 10, lootTable: [{ itemId: 'slimeGel', chance: 0.5, amount: [1, 2] }] },
  { id: 'bat', nameKey: 'bat', level: 3, hp: 45, atk: 5, def: 0, atkInterval: 1200, xpReward: 15, lootTable: [{ itemId: 'batWing', chance: 0.4, amount: [1, 1] }] },
  { id: 'snake', nameKey: 'snake', level: 4, hp: 50, atk: 6, def: 1, atkInterval: 1400, xpReward: 20, lootTable: [{ itemId: 'snakeSkin', chance: 0.5, amount: [1, 1] }] },
  { id: 'goblin', nameKey: 'goblin', level: 5, hp: 60, atk: 8, def: 2, atkInterval: 1500, xpReward: 25, lootTable: [{ itemId: 'gold', chance: 0.8, amount: [2, 5] }, { itemId: 'goblinEar', chance: 0.4, amount: [1, 1] }, { itemId: 'woodenShield', chance: 0.05, amount: [1, 1] }] },
  { id: 'crab', nameKey: 'crab', level: 7, hp: 80, atk: 10, def: 8, atkInterval: 2000, xpReward: 35, lootTable: [{ itemId: 'crabShell', chance: 0.5, amount: [1, 1] }, { itemId: 'crabMeat', chance: 0.5, amount: [1, 1] }] },
  { id: 'spider', nameKey: 'spider', level: 8, hp: 90, atk: 12, def: 3, atkInterval: 1800, xpReward: 40, lootTable: [{ itemId: 'spiderSilk', chance: 0.5, amount: [1, 2] }] },
  { id: 'wolf', nameKey: 'wolf', level: 10, hp: 120, atk: 15, def: 5, atkInterval: 1200, xpReward: 50, lootTable: [{ itemId: 'wolfFang', chance: 0.4, amount: [1, 1] }, { itemId: 'leather', chance: 0.3, amount: [1, 2] }] },
  { id: 'boar', nameKey: 'boar', level: 12, hp: 160, atk: 20, def: 8, atkInterval: 2000, xpReward: 70, lootTable: [{ itemId: 'boarMeat', chance: 0.6, amount: [1, 1] }, { itemId: 'boarTusk', chance: 0.3, amount: [1, 1] }] },
  { id: 'bandit', nameKey: 'bandit', level: 13, hp: 180, atk: 22, def: 6, atkInterval: 1600, xpReward: 80, lootTable: [{ itemId: 'gold', chance: 1, amount: [10, 20] }, { itemId: 'bread', chance: 0.3, amount: [1, 1] }, { itemId: 'ironSword', chance: 0.02, amount: [1, 1] }] },
  { id: 'skeleton', nameKey: 'skeleton', level: 15, hp: 200, atk: 25, def: 10, atkInterval: 2500, xpReward: 100, lootTable: [{ itemId: 'bone', chance: 0.6, amount: [1, 3] }, { itemId: 'boneHelmet', chance: 0.02, amount: [1, 1] }] },
  { id: 'treant', nameKey: 'treant', level: 17, hp: 300, atk: 30, def: 15, atkInterval: 3000, xpReward: 150, lootTable: [{ itemId: 'livingBranch', chance: 0.5, amount: [1, 1] }, { itemId: 'apple', chance: 0.5, amount: [1, 2] }] },
  { id: 'golem', nameKey: 'golem', level: 18, hp: 350, atk: 35, def: 25, atkInterval: 3500, xpReward: 180, lootTable: [{ itemId: 'stoneHeart', chance: 0.4, amount: [1, 1] }, { itemId: 'stone', chance: 0.8, amount: [2, 5] }] },
  { id: 'bear', nameKey: 'bear', level: 20, hp: 400, atk: 40, def: 20, atkInterval: 3000, xpReward: 250, lootTable: [{ itemId: 'bearFur', chance: 0.5, amount: [1, 1] }, { itemId: 'leather', chance: 0.5, amount: [2, 4] }] },
  { id: 'harpy', nameKey: 'harpy', level: 22, hp: 250, atk: 45, def: 5, atkInterval: 1300, xpReward: 300, lootTable: [{ itemId: 'feather', chance: 0.6, amount: [1, 2] }] },
  { id: 'ghost', nameKey: 'ghost', level: 23, hp: 300, atk: 50, def: 0, atkInterval: 1500, xpReward: 350, lootTable: [{ itemId: 'ectoplasm', chance: 0.3, amount: [1, 2] }, { itemId: 'ghostRing', chance: 0.01, amount: [1, 1] }] },
  { id: 'orc', nameKey: 'orc', level: 25, hp: 800, atk: 60, def: 30, atkInterval: 2000, xpReward: 500, lootTable: [{ itemId: 'gold', chance: 1, amount: [10, 30] }, { itemId: 'essence', chance: 0.2, amount: [1, 2] }, { itemId: 'roastPork', chance: 0.1, amount: [1, 1] }] },
  { id: 'obsidianGolem', nameKey: 'obsidianGolem', level: 27, hp: 1000, atk: 70, def: 40, atkInterval: 4000, xpReward: 700, lootTable: [{ itemId: 'obsidian', chance: 0.5, amount: [1, 1] }, { itemId: 'obsidianShield', chance: 0.01, amount: [1, 1] }] },
];

export const COMBAT_UPGRADES: CombatUpgrade[] = [
  // --- CORE (Start) ---
  { id: 'core', category: 'core', nameKey: 'up_core', descriptionKey: 'desc_core', icon: 'Sun', cost: 0, x: 0, y: 0, stats: {} },
  
  // --- OFFENSE BRANCH (Y < 0) ---
  // Strength (Left-Left, 4 Levels)
  { id: 'off_str_1', parentIds: ['core'], category: 'offense', nameKey: 'up_off_str_1', descriptionKey: 'desc_off_atk_2', icon: 'Sword', cost: 1, x: -150, y: -60, stats: { atk: 2 } },
  { id: 'off_str_2', parentIds: ['off_str_1'], category: 'offense', nameKey: 'up_off_str_2', descriptionKey: 'desc_off_atk_4', icon: 'Sword', cost: 2, x: -150, y: -120, stats: { atk: 4 } },
  { id: 'off_str_3', parentIds: ['off_str_2'], category: 'offense', nameKey: 'up_off_str_3', descriptionKey: 'desc_off_atk_6', icon: 'Sword', cost: 3, x: -150, y: -180, stats: { atk: 6 } },
  { id: 'off_str_4', parentIds: ['off_str_3'], category: 'offense', nameKey: 'up_off_str_4', descriptionKey: 'desc_off_atk_8', icon: 'Swords', cost: 4, x: -150, y: -240, stats: { atk: 8 } },

  // Agility (Left-Center, 4 Levels)
  { id: 'off_agi_1', parentIds: ['core'], category: 'offense', nameKey: 'up_off_spd_1', descriptionKey: 'desc_off_spd_5', icon: 'Zap', cost: 1, x: -50, y: -60, stats: { atkSpd: 5 } },
  { id: 'off_agi_2', parentIds: ['off_agi_1'], category: 'offense', nameKey: 'up_off_spd_2', descriptionKey: 'desc_off_spd_10', icon: 'Zap', cost: 2, x: -50, y: -120, stats: { atkSpd: 10 } },
  { id: 'off_agi_3', parentIds: ['off_agi_2'], category: 'offense', nameKey: 'up_off_spd_3', descriptionKey: 'desc_off_spd_15', icon: 'Wind', cost: 3, x: -50, y: -180, stats: { atkSpd: 15 } },
  { id: 'off_agi_4', parentIds: ['off_agi_3'], category: 'offense', nameKey: 'up_off_spd_4', descriptionKey: 'desc_off_spd_20', icon: 'Tornado', cost: 4, x: -50, y: -240, stats: { atkSpd: 20 } },

  // Precision (Right-Center, 4 Levels)
  { id: 'off_crit_1', parentIds: ['core'], category: 'offense', nameKey: 'up_off_crit_1', descriptionKey: 'desc_off_crit_5', icon: 'Crosshair', cost: 1, x: 50, y: -60, stats: { critChance: 5 } },
  { id: 'off_crit_2', parentIds: ['off_crit_1'], category: 'offense', nameKey: 'up_off_crit_2', descriptionKey: 'desc_off_crit_10', icon: 'Crosshair', cost: 2, x: 50, y: -120, stats: { critChance: 10 } },
  { id: 'off_crit_3', parentIds: ['off_crit_2'], category: 'offense', nameKey: 'up_off_crit_3', descriptionKey: 'desc_off_crit_15', icon: 'Target', cost: 3, x: 50, y: -180, stats: { critChance: 15 } },
  { id: 'off_crit_4', parentIds: ['off_crit_3'], category: 'offense', nameKey: 'up_off_crit_4', descriptionKey: 'desc_off_crit_20', icon: 'Target', cost: 4, x: 50, y: -240, stats: { critChance: 20 } },

  // Lethality (Right-Right, 4 Levels)
  { id: 'off_cd_1', parentIds: ['core'], category: 'offense', nameKey: 'up_off_cd_1', descriptionKey: 'desc_off_cd_20', icon: 'Skull', cost: 1, x: 150, y: -60, stats: { critDmg: 20 } },
  { id: 'off_cd_2', parentIds: ['off_cd_1'], category: 'offense', nameKey: 'up_off_cd_2', descriptionKey: 'desc_off_cd_40', icon: 'Skull', cost: 2, x: 150, y: -120, stats: { critDmg: 40 } },
  { id: 'off_cd_3', parentIds: ['off_cd_2'], category: 'offense', nameKey: 'up_off_cd_3', descriptionKey: 'desc_off_cd_60', icon: 'Skull', cost: 3, x: 150, y: -180, stats: { critDmg: 60 } },
  { id: 'off_cd_4', parentIds: ['off_cd_3'], category: 'offense', nameKey: 'up_off_cd_4', descriptionKey: 'desc_off_cd_80', icon: 'Skull', cost: 4, x: 150, y: -240, stats: { critDmg: 80 } },

  // --- OFFENSE MERGES (Specials) ---
  // Strength + Agility = Vampirism
  { id: 'spec_vamp', parentIds: ['off_str_4', 'off_agi_4'], autoUnlockReq: ['off_str_4', 'off_agi_4'], category: 'special', nameKey: 'spec_vamp', descriptionKey: 'desc_spec_vamp', icon: 'Droplet', cost: 0, x: -100, y: -300, stats: { lifestealPercent: 20 } },
  
  // Agility + Precision = Frenzy
  { id: 'spec_frenzy', parentIds: ['off_agi_4', 'off_crit_4'], autoUnlockReq: ['off_agi_4', 'off_crit_4'], category: 'special', nameKey: 'spec_frenzy', descriptionKey: 'desc_spec_frenzy', icon: 'Flame', cost: 0, x: 0, y: -300, stats: { critSpdBuff: true } },

  // Precision + Lethality = Armor Pierce
  { id: 'spec_pierce', parentIds: ['off_crit_4', 'off_cd_4'], autoUnlockReq: ['off_crit_4', 'off_cd_4'], category: 'special', nameKey: 'spec_pierce', descriptionKey: 'desc_spec_pierce', icon: 'Drill', cost: 0, x: 100, y: -300, stats: { ignoreDefPercent: 30 } },

  // --- DEFENSE BRANCH (Y > 0) ---
  // Armor (Left, 4 Levels)
  { id: 'def_arm_1', parentIds: ['core'], category: 'defense', nameKey: 'up_def_arm_1', descriptionKey: 'desc_def_def_2', icon: 'Shield', cost: 1, x: -150, y: 60, stats: { def: 2 } },
  { id: 'def_arm_2', parentIds: ['def_arm_1'], category: 'defense', nameKey: 'up_def_arm_2', descriptionKey: 'desc_def_def_4', icon: 'Shield', cost: 2, x: -150, y: 120, stats: { def: 4 } },
  { id: 'def_arm_3', parentIds: ['def_arm_2'], category: 'defense', nameKey: 'up_def_arm_3', descriptionKey: 'desc_def_def_6', icon: 'ShieldCheck', cost: 3, x: -150, y: 180, stats: { def: 6 } },
  { id: 'def_arm_4', parentIds: ['def_arm_3'], category: 'defense', nameKey: 'up_def_arm_4', descriptionKey: 'desc_def_def_8', icon: 'Castle', cost: 4, x: -150, y: 240, stats: { def: 8 } },

  // Vitality (Left-Center, 4 Levels)
  { id: 'def_vit_1', parentIds: ['core'], category: 'defense', nameKey: 'up_def_vit_1', descriptionKey: 'desc_def_hp_10', icon: 'Heart', cost: 1, x: -50, y: 60, stats: { hp: 10 } },
  { id: 'def_vit_2', parentIds: ['def_vit_1'], category: 'defense', nameKey: 'up_def_vit_2', descriptionKey: 'desc_def_hp_20', icon: 'Heart', cost: 2, x: -50, y: 120, stats: { hp: 20 } },
  { id: 'def_vit_3', parentIds: ['def_vit_2'], category: 'defense', nameKey: 'up_def_vit_3', descriptionKey: 'desc_def_hp_30', icon: 'Heart', cost: 3, x: -50, y: 180, stats: { hp: 30 } },
  { id: 'def_vit_4', parentIds: ['def_vit_3'], category: 'defense', nameKey: 'up_def_vit_4', descriptionKey: 'desc_def_hp_40', icon: 'Heart', cost: 4, x: -50, y: 240, stats: { hp: 40 } },

  // Recovery (Right-Center, 4 Levels)
  { id: 'def_reg_1', parentIds: ['core'], category: 'defense', nameKey: 'up_def_reg_1', descriptionKey: 'desc_def_reg_2', icon: 'Plus', cost: 1, x: 50, y: 60, stats: { hpRegen: 2 } },
  { id: 'def_reg_2', parentIds: ['def_reg_1'], category: 'defense', nameKey: 'up_def_reg_2', descriptionKey: 'desc_def_reg_4', icon: 'PlusCircle', cost: 2, x: 50, y: 120, stats: { hpRegen: 4 } },
  { id: 'def_reg_3', parentIds: ['def_reg_2'], category: 'defense', nameKey: 'up_def_reg_3', descriptionKey: 'desc_def_reg_6', icon: 'Activity', cost: 3, x: 50, y: 180, stats: { hpRegen: 6 } },
  { id: 'def_reg_4', parentIds: ['def_reg_3'], category: 'defense', nameKey: 'up_def_reg_4', descriptionKey: 'desc_def_reg_8', icon: 'Sparkles', cost: 4, x: 50, y: 240, stats: { hpRegen: 8 } },

  // Evasion/Dodge (Right, 4 Levels - New)
  { id: 'def_eva_1', parentIds: ['core'], category: 'defense', nameKey: 'up_def_eva_1', descriptionKey: 'desc_def_eva_5', icon: 'Move', cost: 1, x: 150, y: 60, stats: { dodge: 5 } },
  { id: 'def_eva_2', parentIds: ['def_eva_1'], category: 'defense', nameKey: 'up_def_eva_2', descriptionKey: 'desc_def_eva_10', icon: 'Move', cost: 2, x: 150, y: 120, stats: { dodge: 10 } },
  { id: 'def_eva_3', parentIds: ['def_eva_2'], category: 'defense', nameKey: 'up_def_eva_3', descriptionKey: 'desc_def_eva_15', icon: 'Move', cost: 3, x: 150, y: 180, stats: { dodge: 15 } },
  { id: 'def_eva_4', parentIds: ['def_eva_3'], category: 'defense', nameKey: 'up_def_eva_4', descriptionKey: 'desc_def_eva_20', icon: 'Move', cost: 4, x: 150, y: 240, stats: { dodge: 20 } },

  // --- DEFENSE MERGES (Specials) ---
  // Life + Armor = Thorns
  { id: 'spec_thorns', parentIds: ['def_vit_4', 'def_arm_4'], autoUnlockReq: ['def_vit_4', 'def_arm_4'], category: 'special', nameKey: 'spec_thorns', descriptionKey: 'desc_spec_thorns', icon: 'Sprout', cost: 0, x: -100, y: 300, stats: { reflectPercent: 20 } },
  
  // Life + Recovery = Titan
  { id: 'spec_titan', parentIds: ['def_vit_4', 'def_reg_4'], autoUnlockReq: ['def_vit_4', 'def_reg_4'], category: 'special', nameKey: 'spec_titan', descriptionKey: 'desc_spec_titan', icon: 'Dumbbell', cost: 0, x: 0, y: 300, stats: { hpToAtkPercent: 10 } },

  // Recovery + Evasion = Elusive Healing (New)
  { id: 'spec_heal_dodge', parentIds: ['def_reg_4', 'def_eva_4'], autoUnlockReq: ['def_reg_4', 'def_eva_4'], category: 'special', nameKey: 'spec_heal_dodge', descriptionKey: 'desc_spec_heal_dodge', icon: 'Ghost', cost: 0, x: 100, y: 300, stats: { healOnDodge: 10 } }, 

  // --- PRODUCTION (Restructured Tree for aesthetics) ---
  
  // Root: Crafting 1 (Start Point)
  { id: 'prod_craft_1', parentIds: ['core'], category: 'production', nameKey: 'up_prod_craft_1', descriptionKey: 'desc_prod_craft_10', icon: 'Hammer', cost: 2, x: 300, y: 0, stats: { craftSpeed: 10 } },
  
  // Top Branch (Gather -> Wood)
  { id: 'prod_gather_1', parentIds: ['prod_craft_1'], category: 'production', nameKey: 'up_prod_gather_1', descriptionKey: 'desc_prod_gather_10', icon: 'Pickaxe', cost: 2, x: 300, y: -100, stats: { miningSpeed: 10 } },
  { id: 'prod_gather_2', parentIds: ['prod_gather_1'], category: 'production', nameKey: 'up_prod_gather_2', descriptionKey: 'desc_prod_gather_15', icon: 'Pickaxe', cost: 3, x: 300, y: -180, stats: { miningSpeed: 15 } },
  { id: 'prod_wood_1', parentIds: ['prod_gather_1'], category: 'production', nameKey: 'up_prod_wood_1', descriptionKey: 'desc_prod_wood_10', icon: 'Axe', cost: 2, x: 380, y: -100, stats: { woodSpeed: 10 } },
  { id: 'prod_wood_2', parentIds: ['prod_wood_1'], category: 'production', nameKey: 'up_prod_wood_2', descriptionKey: 'desc_prod_wood_15', icon: 'Axe', cost: 3, x: 380, y: -180, stats: { woodSpeed: 15 } },

  // Bottom Branch (Farm -> Fish)
  { id: 'prod_farm_1', parentIds: ['prod_craft_1'], category: 'production', nameKey: 'up_prod_farm_1', descriptionKey: 'desc_prod_farm_10', icon: 'Sprout', cost: 2, x: 300, y: 100, stats: { farmSpeed: 10 } },
  { id: 'prod_farm_2', parentIds: ['prod_farm_1'], category: 'production', nameKey: 'up_prod_farm_2', descriptionKey: 'desc_prod_farm_15', icon: 'Sprout', cost: 3, x: 300, y: 180, stats: { farmSpeed: 15 } },
  { id: 'prod_fish_1', parentIds: ['prod_farm_1'], category: 'production', nameKey: 'up_prod_fish_1', descriptionKey: 'desc_prod_fish_10', icon: 'Fish', cost: 2, x: 380, y: 100, stats: { fishingSpeed: 10 } },
  { id: 'prod_fish_2', parentIds: ['prod_fish_1'], category: 'production', nameKey: 'up_prod_fish_2', descriptionKey: 'desc_prod_fish_15', icon: 'Fish', cost: 3, x: 380, y: 180, stats: { fishingSpeed: 15 } },
  { id: 'prod_fish_rare_1', parentIds: ['prod_fish_2'], category: 'production', nameKey: 'up_prod_fish_rare_1', descriptionKey: 'desc_prod_fish_rare_5', icon: 'Star', cost: 3, x: 460, y: 180, stats: { fishingLuck: 5 } },
  { id: 'prod_fish_rare_2', parentIds: ['prod_fish_rare_1'], category: 'production', nameKey: 'up_prod_fish_rare_2', descriptionKey: 'desc_prod_fish_rare_10', icon: 'Star', cost: 4, x: 540, y: 180, stats: { fishingLuck: 10 } },

  // Right Branch (Processing Chain)
  { id: 'prod_craft_2', parentIds: ['prod_craft_1'], category: 'production', nameKey: 'up_prod_craft_2', descriptionKey: 'desc_prod_craft_15', icon: 'Hammer', cost: 3, x: 380, y: 0, stats: { craftSpeed: 15 } },
  { id: 'prod_smith_1', parentIds: ['prod_craft_2'], category: 'production', nameKey: 'up_prod_smith_1', descriptionKey: 'desc_prod_smith_10', icon: 'Anvil', cost: 2, x: 460, y: 0, stats: { smithingSpeed: 10 } },
  { id: 'prod_smith_2', parentIds: ['prod_smith_1'], category: 'production', nameKey: 'up_prod_smith_2', descriptionKey: 'desc_prod_smith_15', icon: 'Anvil', cost: 3, x: 540, y: 0, stats: { smithingSpeed: 15 } },
  { id: 'prod_enhance_1', parentIds: ['prod_smith_2'], category: 'production', nameKey: 'up_prod_enhance_1', descriptionKey: 'desc_prod_enhance_5', icon: 'Sparkles', cost: 3, x: 620, y: 0, stats: { enhanceChance: 5 } },
  { id: 'prod_enhance_2', parentIds: ['prod_enhance_1'], category: 'production', nameKey: 'up_prod_enhance_2', descriptionKey: 'desc_prod_enhance_10', icon: 'Sparkles', cost: 4, x: 700, y: 0, stats: { enhanceChance: 10 } },

  // Construction (Below Smith)
  { id: 'prod_build_1', parentIds: ['prod_smith_1'], category: 'production', nameKey: 'up_prod_build_1', descriptionKey: 'desc_prod_build_5', icon: 'BrickWall', cost: 2, x: 460, y: 80, stats: { constructSpeed: 5 } },
  { id: 'prod_build_2', parentIds: ['prod_build_1'], category: 'production', nameKey: 'up_prod_build_2', descriptionKey: 'desc_prod_build_10', icon: 'BrickWall', cost: 3, x: 540, y: 80, stats: { constructSpeed: 10 } },

  // Economy (Above Smith)
  { id: 'prod_save_1', parentIds: ['prod_smith_1'], category: 'production', nameKey: 'up_prod_save_1', descriptionKey: 'desc_prod_save_5', icon: 'Recycle', cost: 2, x: 460, y: -80, stats: { resourceSave: 5 } },
  { id: 'prod_save_2', parentIds: ['prod_save_1'], category: 'production', nameKey: 'up_prod_save_2', descriptionKey: 'desc_prod_save_10', icon: 'Recycle', cost: 3, x: 540, y: -80, stats: { resourceSave: 10 } },
  { id: 'prod_drop_1', parentIds: ['prod_save_2'], category: 'production', nameKey: 'up_prod_drop_1', descriptionKey: 'desc_prod_drop_30', icon: 'Gem', cost: 3, x: 620, y: -80, stats: { dropRate: 30 } },
  { id: 'prod_drop_2', parentIds: ['prod_drop_1'], category: 'production', nameKey: 'up_prod_drop_2', descriptionKey: 'desc_prod_drop_60', icon: 'Gem', cost: 4, x: 700, y: -80, stats: { dropRate: 60 } },
];

export const SHOP_ITEMS = [
   { itemId: 'wood', price: 2 },
   { itemId: 'stone', price: 2 },
   { itemId: 'copper', price: 10 },
   { itemId: 'iron', price: 15 },
   { itemId: 'bread', price: 50 },
];
