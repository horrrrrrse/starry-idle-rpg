

import { Item, ItemType, EquipmentSlot } from '../types';

export const ITEMS: Record<string, Item> = {
  gold: { id: 'gold', type: ItemType.Currency, icon: 'Coins', value: 1 },
  // Farming
  egg: { id: 'egg', type: ItemType.Resource, icon: 'Egg', value: 5 },
  wheat: { id: 'wheat', type: ItemType.Resource, icon: 'Wheat', value: 8 },
  apple: { id: 'apple', type: ItemType.Resource, icon: 'Apple', value: 12 },
  carrot: { id: 'carrot', type: ItemType.Resource, icon: 'Carrot', value: 15 },
  sugar: { id: 'sugar', type: ItemType.Resource, icon: 'Candy', value: 15 },
  cotton: { id: 'cotton', type: ItemType.Resource, icon: 'Cloud', value: 12 },
  // Woodcutting Logs
  wood: { id: 'wood', type: ItemType.Resource, icon: 'Trees', value: 4 },
  pineLog: { id: 'pineLog', type: ItemType.Resource, icon: 'TreePine', value: 8 },
  mapleLog: { id: 'mapleLog', type: ItemType.Resource, icon: 'Trees', value: 15 },
  oakLog: { id: 'oakLog', type: ItemType.Resource, icon: 'Trees', value: 25 },
  spiritWood: { id: 'spiritWood', type: ItemType.Resource, icon: 'Sparkles', value: 40 },
  elderWood: { id: 'elderWood', type: ItemType.Resource, icon: 'Sprout', value: 60 },
  
  // Mining
  stone: { id: 'stone', type: ItemType.Resource, icon: 'Mountain', value: 2 },
  iron: { id: 'iron', type: ItemType.Resource, icon: 'Pickaxe', value: 20 },
  copper: { id: 'copper', type: ItemType.Resource, icon: 'Hammer', value: 15 },
  silver: { id: 'silver', type: ItemType.Resource, icon: 'Gem', value: 25 },
  goldOre: { id: 'goldOre', type: ItemType.Resource, icon: 'Coins', value: 40 }, 
  obsidian: { id: 'obsidian', type: ItemType.Resource, icon: 'Diamond', value: 120 },
  
  // Materials
  stick: { id: 'stick', type: ItemType.Resource, icon: 'Minus', value: 2 },
  plank: { id: 'plank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 10 },
  pinePlank: { id: 'pinePlank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 20 },
  maplePlank: { id: 'maplePlank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 35 },
  oakPlank: { id: 'oakPlank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 50 },
  spiritPlank: { id: 'spiritPlank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 80 },
  elderPlank: { id: 'elderPlank', type: ItemType.Resource, icon: 'LayoutDashboard', value: 120 },

  ironIngot: { id: 'ironIngot', type: ItemType.Resource, icon: 'Cuboid', value: 50 },
  copperIngot: { id: 'copperIngot', type: ItemType.Resource, icon: 'Cuboid', value: 35 },
  silverIngot: { id: 'silverIngot', type: ItemType.Resource, icon: 'Cuboid', value: 60 },
  goldIngot: { id: 'goldIngot', type: ItemType.Resource, icon: 'Cuboid', value: 100 },
  leather: { id: 'leather', type: ItemType.Resource, icon: 'Scroll', value: 25 },
  essence: { id: 'essence', type: ItemType.Resource, icon: 'Sparkle', value: 50 },
  
  // Drops
  slimeGel: { id: 'slimeGel', type: ItemType.Resource, icon: 'Droplets', value: 10 },
  goblinEar: { id: 'goblinEar', type: ItemType.Resource, icon: 'Ear', value: 20 },
  wolfFang: { id: 'wolfFang', type: ItemType.Resource, icon: 'Triangle', value: 30 },
  bone: { id: 'bone', type: ItemType.Resource, icon: 'Bone', value: 25 },
  bearFur: { id: 'bearFur', type: ItemType.Resource, icon: 'PawPrint', value: 60 },
  batWing: { id: 'batWing', type: ItemType.Resource, icon: 'Feather', value: 15 },
  spiderSilk: { id: 'spiderSilk', type: ItemType.Resource, icon: 'Snowflake', value: 25 },
  boarMeat: { id: 'boarMeat', type: ItemType.Resource, icon: 'Beef', value: 35 },
  boarTusk: { id: 'boarTusk', type: ItemType.Resource, icon: 'Moon', value: 40 },
  stoneHeart: { id: 'stoneHeart', type: ItemType.Resource, icon: 'Heart', value: 80 },
  ectoplasm: { id: 'ectoplasm', type: ItemType.Resource, icon: 'Ghost', value: 100 },
  snakeSkin: { id: 'snakeSkin', type: ItemType.Resource, icon: 'Scroll', value: 20 },
  crabShell: { id: 'crabShell', type: ItemType.Resource, icon: 'Shield', value: 25 },
  crabMeat: { id: 'crabMeat', type: ItemType.Resource, icon: 'Fish', value: 25 },
  livingBranch: { id: 'livingBranch', type: ItemType.Resource, icon: 'Sprout', value: 50 },
  feather: { id: 'feather', type: ItemType.Resource, icon: 'Feather', value: 40 },
  
  // Bait & Fish
  worm: { id: 'worm', type: ItemType.Bait, icon: 'Bug', value: 5, stats: { fishingLuck: 5 } }, 
  cricket: { id: 'cricket', type: ItemType.Bait, icon: 'Bug', value: 15, stats: { fishingLuck: 10 } },
  glowbug: { id: 'glowbug', type: ItemType.Bait, icon: 'Bug', value: 40, stats: { fishingLuck: 20 } },
  magicLure: { id: 'magicLure', type: ItemType.Bait, icon: 'Sparkle', value: 100, stats: { fishingLuck: 50 } },
  
  rawFish: { id: 'rawFish', type: ItemType.Resource, icon: 'Fish', value: 15 },
  salmon: { id: 'salmon', type: ItemType.Resource, icon: 'Fish', value: 40 },
  tuna: { id: 'tuna', type: ItemType.Resource, icon: 'Fish', value: 80 },

  // Food
  friedEgg: { id: 'friedEgg', type: ItemType.Consumable, icon: 'EggFried', value: 15, stats: { hp: 10, fishingLuck: 5 } },
  bread: { id: 'bread', type: ItemType.Consumable, icon: 'Croissant', value: 25, stats: { hp: 25, fishingLuck: 8 } },
  carrotStew: { id: 'carrotStew', type: ItemType.Consumable, icon: 'Soup', value: 45, stats: { hp: 60, fishingLuck: 12 } },
  applePie: { id: 'applePie', type: ItemType.Consumable, icon: 'CakeSlice', value: 60, stats: { hp: 90, fishingLuck: 15 } },
  roastPork: { id: 'roastPork', type: ItemType.Consumable, icon: 'Ham', value: 80, stats: { hp: 150, fishingLuck: 20 } },
  steamedCrab: { id: 'steamedCrab', type: ItemType.Consumable, icon: 'Fish', value: 100, stats: { hp: 120, fishingLuck: 25 } },
  sushi: { id: 'sushi', type: ItemType.Consumable, icon: 'Fish', value: 150, stats: { hp: 200, fishingLuck: 35 } },

  // Weapons
  woodenSword: { id: 'woodenSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 50, stats: { atk: 3 } },
  swiftDagger: { id: 'swiftDagger', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 150, stats: { atk: 5, atkSpd: 15 } },
  wolfDagger: { id: 'wolfDagger', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 300, stats: { atk: 12, critChance: 10 } },
  tuskSpear: { id: 'tuskSpear', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Swords', value: 500, stats: { atk: 25, critChance: 15, atkSpd: -5 } },
  ironMace: { id: 'ironMace', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 400, stats: { atk: 25, atkSpd: -10 } },
  ironSword: { id: 'ironSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 450, stats: { atk: 20 } },
  silverSword: { id: 'silverSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 800, stats: { atk: 35 } },
  spiritStaff: { id: 'spiritStaff', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Wand2', value: 2000, stats: { atk: 50, hpRegen: 2 } },
  ancientHammer: { id: 'ancientHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 5000, stats: { atk: 40, enhanceChance: 10 } },
  livingStaff: { id: 'livingStaff', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Wand2', value: 1200, stats: { atk: 30, hpRegen: 3 } },

  goblinDagger: { id: 'goblinDagger', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 200, stats: { atk: 6, speed: 5 } },
  boneSword: { id: 'boneSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 600, stats: { atk: 15, critChance: 5 } },
  batWingScythe: { id: 'batWingScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 400, stats: { atk: 12, speed: 5 } },
  spiderDagger: { id: 'spiderDagger', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 450, stats: { atk: 10, atkSpd: 10 } },

  // --- NEW HIGH LEVEL WEAPONS ---
  obsidianSword: { id: 'obsidianSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 3000, stats: { atk: 60, critDmg: 50 } },
  crystalSword: { id: 'crystalSword', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 4000, stats: { atk: 50, speed: 10, atkSpd: 10 } },
  elderBow: { id: 'elderBow', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Crosshair', value: 3500, stats: { atk: 45, atkSpd: 20, critChance: 10 } },
  phantomBlade: { id: 'phantomBlade', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 4500, stats: { atk: 55, lifesteal: 5, dodge: 5 } },
  titanMaul: { id: 'titanMaul', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 5000, stats: { atk: 80, atkSpd: -20, defPen: 20 } },
  warlordAxe: { id: 'warlordAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 3200, stats: { atk: 65, critChance: 15 } },

  // Armor
  woodenShield: { id: 'woodenShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 40, stats: { def: 1 } },
  pineShield: { id: 'pineShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 150, stats: { def: 3 } },
  mapleShield: { id: 'mapleShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 300, stats: { def: 6 } },
  oakShield: { id: 'oakShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 450, stats: { def: 9 } },
  spiritShield: { id: 'spiritShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 700, stats: { def: 12, hpRegen: 1 } },
  elderShield: { id: 'elderShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 1000, stats: { def: 18, hpRegen: 2 } },
  obsidianShield: { id: 'obsidianShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 2500, stats: { def: 30, thorns: 10, speed: -5 } },
  crystalShield: { id: 'crystalShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 3500, stats: { def: 25, block: 10, hp: 50 } },

  woodenTunic: { id: 'woodenTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 60, stats: { def: 2 } },
  clothTunic: { id: 'clothTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 100, stats: { def: 2, hp: 10 } },
  pineTunic: { id: 'pineTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 200, stats: { def: 4, hp: 20 } },
  mapleTunic: { id: 'mapleTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 400, stats: { def: 8, hp: 40 } },
  oakTunic: { id: 'oakTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 600, stats: { def: 12, hp: 60 } },
  spiritTunic: { id: 'spiritTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 900, stats: { def: 16, hp: 80, hpRegen: 1 } },
  elderTunic: { id: 'elderTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 1500, stats: { def: 24, hp: 120, hpRegen: 2 } },

  silkRobe: { id: 'silkRobe', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 350, stats: { def: 5, speed: 10, craftSpeed: 5 } },
  bearTunic: { id: 'bearTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 600, stats: { def: 10, hp: 50 } },
  ironArmor: { id: 'ironArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 500, stats: { def: 15 } },
  golemArmor: { id: 'golemArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 1000, stats: { def: 25, thorns: 8 } },
  goldPlate: { id: 'goldPlate', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 1500, stats: { def: 25, thorns: 5 } },
  
  gatheringGloves: { id: 'gatheringGloves', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Hand', value: 200, stats: { speed: 10 } },
  minerHelmet: { id: 'minerHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 300, stats: { def: 3, miningSpeed: 5 } },
  boneHelmet: { id: 'boneHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'Skull', value: 350, stats: { def: 5, atk: 2 } },
  crabHelmet: { id: 'crabHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 250, stats: { def: 8, thorns: 2 } },
  featherCap: { id: 'featherCap', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'Bird', value: 800, stats: { def: 2, speed: 10, luck: 0.1 } },

  wingedBoots: { id: 'wingedBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 250, stats: { speed: 15 } },
  snakeBoots: { id: 'snakeBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 200, stats: { speed: 10, def: 2 } },

  critRing: { id: 'critRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'CircleDot', value: 1000, stats: { critChance: 10, critDmg: 20 } },
  ghostRing: { id: 'ghostRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Circle', value: 1500, stats: { luck: 0.2, resourceSave: 5 } },
  assassinCloak: { id: 'assassinCloak', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'VenetianMask', value: 1200, stats: { def: 5, speed: 5, critChance: 5 } },

  // --- NEW HIGH LEVEL ARMOR ---
  // Crystal Set (Lvl 35)
  crystalHelm: { id: 'crystalHelm', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 2500, stats: { def: 15, hp: 50, hpRegen: 2 } },
  crystalArmor: { id: 'crystalArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 3500, stats: { def: 35, hp: 100, hpRegen: 4 } },
  crystalBoots: { id: 'crystalBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 2500, stats: { def: 12, hp: 40, speed: 5 } },

  // Warlord Set (Lvl 35 - Aggressive)
  warlordHelm: { id: 'warlordHelm', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'Skull', value: 2800, stats: { def: 12, atk: 5, critChance: 3 } },
  warlordPlate: { id: 'warlordPlate', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 3800, stats: { def: 30, atk: 10, critChance: 5 } },
  warlordBoots: { id: 'warlordBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 2800, stats: { def: 10, atk: 4, speed: 5 } },

  // Phantom Set (Lvl 40 - Dodge/Lifesteal)
  phantomMask: { id: 'phantomMask', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'VenetianMask', value: 3500, stats: { def: 8, dodge: 8, lifesteal: 2 } },
  phantomCloak: { id: 'phantomCloak', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 4500, stats: { def: 15, dodge: 12, lifesteal: 4 } },
  phantomBoots: { id: 'phantomBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 3500, stats: { def: 6, dodge: 8, speed: 15 } },

  // --- NEW HIGH LEVEL ACCESSORIES ---
  royalCrown: { id: 'royalCrown', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'Crown', value: 5000, stats: { def: 5, goldBonus: 20, xpBonus: 10 } },
  vampireFangs: { id: 'vampireFangs', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Moon', value: 3000, stats: { lifesteal: 5, atk: 5 } },
  titanHeart: { id: 'titanHeart', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Heart', value: 4000, stats: { hp: 200, hpRegen: 5 } },
  natureGrasp: { id: 'natureGrasp', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Sprout', value: 2500, stats: { farmSpeed: 20, woodSpeed: 20 } },
  scholarRing: { id: 'scholarRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'BookOpen', value: 3000, stats: { xpBonus: 15 } },
  berserkerRing: { id: 'berserkerRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Sword', value: 3500, stats: { atk: 15, critChance: 5, def: -5 } },
  guardianRing: { id: 'guardianRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Shield', value: 3500, stats: { def: 15, block: 5 } },
  merchantRing: { id: 'merchantRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Coins', value: 4000, stats: { goldBonus: 25, shopDiscount: 10 } },
  fisherRing: { id: 'fisherRing', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Fish', value: 2500, stats: { fishingLuck: 20, fishingSpeed: 10 } },

  // Lower Tier Sets
  slimeHelmet: { id: 'slimeHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 100, stats: { def: 1, hp: 5 } },
  slimeTunic: { id: 'slimeTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 120, stats: { def: 2, hp: 10 } },
  slimeBoots: { id: 'slimeBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 80, stats: { def: 1, speed: 5 } },

  goblinShield: { id: 'goblinShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 180, stats: { def: 3, speed: 2 } },
  goblinBoots: { id: 'goblinBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 180, stats: { def: 1, speed: 8 } },

  wolfHelmet: { id: 'wolfHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 350, stats: { def: 3, critChance: 2 } },
  wolfTunic: { id: 'wolfTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 400, stats: { def: 6, critChance: 3 } },
  wolfBoots: { id: 'wolfBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 300, stats: { def: 2, critChance: 2 } },

  boneTunic: { id: 'boneTunic', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 500, stats: { def: 8, atk: 2 } },
  boneBoots: { id: 'boneBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 400, stats: { def: 4, atk: 1 } },
  boneShield: { id: 'boneShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 500, stats: { def: 10, atk: 1 } },

  bearHelmet: { id: 'bearHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 450, stats: { def: 5, hp: 30 } },
  bearBoots: { id: 'bearBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 400, stats: { def: 3, hp: 20 } },
  bearGloves: { id: 'bearGloves', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Hand', value: 350, stats: { def: 2, hp: 15 } },

  batMask: { id: 'batMask', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'VenetianMask', value: 400, stats: { def: 2, dodge: 2 } },
  batCloak: { id: 'batCloak', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 500, stats: { def: 4, dodge: 3 } },
  batBoots: { id: 'batBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 400, stats: { def: 2, dodge: 2, speed: 5 } },

  spiderHood: { id: 'spiderHood', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 500, stats: { def: 3, atkSpd: 5 } },
  spiderRobe: { id: 'spiderRobe', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 600, stats: { def: 6, atkSpd: 8 } },
  spiderGloves: { id: 'spiderGloves', type: ItemType.Equipment, slot: EquipmentSlot.Accessory, icon: 'Hand', value: 450, stats: { def: 2, atkSpd: 5 } },

  boarHelm: { id: 'boarHelm', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 550, stats: { def: 6, thorns: 2 } },
  boarArmor: { id: 'boarArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 700, stats: { def: 12, thorns: 4 } },
  boarBoots: { id: 'boarBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 500, stats: { def: 4, thorns: 2 } },

  snakeHelmet: { id: 'snakeHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 600, stats: { def: 4, dodge: 3 } },
  snakeArmor: { id: 'snakeArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 800, stats: { def: 8, dodge: 5 } },

  crabArmor: { id: 'crabArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 900, stats: { def: 15, block: 5 } },
  crabBoots: { id: 'crabBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 700, stats: { def: 6, block: 3 } },
  crabShield: { id: 'crabShield', type: ItemType.Equipment, slot: EquipmentSlot.OffHand, icon: 'Shield', value: 800, stats: { def: 12, block: 5 } },

  livingHelm: { id: 'livingHelm', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 1000, stats: { def: 5, hpRegen: 2 } },
  livingArmor: { id: 'livingArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 1500, stats: { def: 10, hpRegen: 4 } },
  livingBoots: { id: 'livingBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 1000, stats: { def: 4, hpRegen: 2 } },

  obsidianHelmet: { id: 'obsidianHelmet', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'HardHat', value: 2000, stats: { def: 12, thorns: 5 } },
  obsidianArmor: { id: 'obsidianArmor', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shield', value: 3000, stats: { def: 25, thorns: 10 } },
  obsidianBoots: { id: 'obsidianBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 2000, stats: { def: 10, thorns: 5 } },

  spectralHood: { id: 'spectralHood', type: ItemType.Equipment, slot: EquipmentSlot.Head, icon: 'VenetianMask', value: 2200, stats: { def: 5, dodge: 5, lifesteal: 2 } },
  spectralRobes: { id: 'spectralRobes', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 2800, stats: { def: 10, dodge: 5, lifesteal: 3 } },

  featherRobes: { id: 'featherRobes', type: ItemType.Equipment, slot: EquipmentSlot.Body, icon: 'Shirt', value: 1500, stats: { def: 4, speed: 10, luck: 0.1 } },
  featherBoots: { id: 'featherBoots', type: ItemType.Equipment, slot: EquipmentSlot.Legs, icon: 'Footprints', value: 1200, stats: { def: 2, speed: 15 } },

  // Tools: Stone (Lvl 1)
  stonePickaxe: { id: 'stonePickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 30, stats: { atk: 2, miningSpeed: 5 } },
  stoneHammer: { id: 'stoneHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 30, stats: { atk: 3, constructSpeed: 5 } },
  stoneTongs: { id: 'stoneTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 30, stats: { atk: 2, enhanceChance: 2, smithingSpeed: 5 } },
  stoneAxe: { id: 'stoneAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 30, stats: { atk: 2, woodSpeed: 5 } },
  stoneScythe: { id: 'stoneScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 30, stats: { atk: 2, farmSpeed: 5 } },
  stonePan: { id: 'stonePan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 30, stats: { atk: 2, cookingSpeed: 5 } },
  woodenRod: { id: 'woodenRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 50, stats: { atk: 1, fishingSpeed: 5, fishingLuck: 0 } },
  
  // Tools: Copper / Pine (Lvl 5)
  copperPickaxe: { id: 'copperPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 100, stats: { atk: 4, miningSpeed: 10 } },
  copperAxe: { id: 'copperAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 100, stats: { atk: 4, woodSpeed: 10 } },
  copperScythe: { id: 'copperScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 100, stats: { atk: 4, farmSpeed: 10 } },
  copperPan: { id: 'copperPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 100, stats: { atk: 4, cookingSpeed: 10 } },
  copperHammer: { id: 'copperHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 100, stats: { atk: 5, constructSpeed: 10 } },
  copperTongs: { id: 'copperTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 100, stats: { atk: 3, enhanceChance: 4, smithingSpeed: 10 } },
  copperRod: { id: 'copperRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 150, stats: { atk: 3, fishingSpeed: 10, fishingLuck: 5 } },
  
  pinePickaxe: { id: 'pinePickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 100, stats: { atk: 4, miningSpeed: 10 } },
  pineAxe: { id: 'pineAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 100, stats: { atk: 4, woodSpeed: 10 } },
  pineScythe: { id: 'pineScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 100, stats: { atk: 4, farmSpeed: 10 } },
  pinePan: { id: 'pinePan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 100, stats: { atk: 4, cookingSpeed: 10 } },
  pineRod: { id: 'pineRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 150, stats: { atk: 2, fishingSpeed: 10, fishingLuck: 5 } },

  // Tools: Iron / Maple (Lvl 10)
  ironPickaxe: { id: 'ironPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 250, stats: { atk: 8, miningSpeed: 15 } },
  ironAxe: { id: 'ironAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 250, stats: { atk: 8, woodSpeed: 15 } },
  ironScythe: { id: 'ironScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 250, stats: { atk: 8, farmSpeed: 15 } },
  fryingPan: { id: 'fryingPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 250, stats: { atk: 8, cookingSpeed: 15 } },
  ironHammer: { id: 'ironHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 250, stats: { atk: 10, constructSpeed: 15 } },
  ironTongs: { id: 'ironTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 250, stats: { atk: 6, enhanceChance: 6, smithingSpeed: 15 } },
  ironRod: { id: 'ironRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 300, stats: { atk: 5, fishingSpeed: 15, fishingLuck: 10 } },

  maplePickaxe: { id: 'maplePickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 250, stats: { atk: 8, miningSpeed: 15 } },
  mapleAxe: { id: 'mapleAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 250, stats: { atk: 8, woodSpeed: 15 } },
  mapleScythe: { id: 'mapleScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 250, stats: { atk: 8, farmSpeed: 15 } },
  maplePan: { id: 'maplePan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 250, stats: { atk: 8, cookingSpeed: 15 } },
  mapleRod: { id: 'mapleRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 350, stats: { atk: 3, fishingSpeed: 15, fishingLuck: 10 } },

  // Tools: Silver / Oak (Lvl 15)
  silverPickaxe: { id: 'silverPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 300, stats: { atk: 12, miningSpeed: 20 } },
  silverAxe: { id: 'silverAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 300, stats: { atk: 12, woodSpeed: 20 } },
  silverScythe: { id: 'silverScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 300, stats: { atk: 12, farmSpeed: 20 } },
  silverPan: { id: 'silverPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 300, stats: { atk: 12, cookingSpeed: 20 } },
  silverHammer: { id: 'silverHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 300, stats: { atk: 15, constructSpeed: 20 } },
  silverTongs: { id: 'silverTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 300, stats: { atk: 9, enhanceChance: 8, smithingSpeed: 20 } },
  silverRod: { id: 'silverRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 500, stats: { atk: 8, fishingSpeed: 20, fishingLuck: 15 } },

  oakPickaxe: { id: 'oakPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 300, stats: { atk: 12, miningSpeed: 20 } },
  oakAxe: { id: 'oakAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 300, stats: { atk: 12, woodSpeed: 20 } },
  oakScythe: { id: 'oakScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 300, stats: { atk: 12, farmSpeed: 20 } },
  oakPan: { id: 'oakPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 300, stats: { atk: 12, cookingSpeed: 20 } },
  oakRod: { id: 'oakRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 450, stats: { atk: 5, fishingSpeed: 20, fishingLuck: 15 } },

  // Tools: Gold / Spirit (Lvl 20)
  goldPickaxe: { id: 'goldPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 400, stats: { atk: 16, miningSpeed: 25 } },
  goldAxe: { id: 'goldAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 400, stats: { atk: 16, woodSpeed: 25 } },
  goldScythe: { id: 'goldScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 400, stats: { atk: 16, farmSpeed: 25 } },
  chefKnife: { id: 'chefKnife', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sword', value: 400, stats: { atk: 16, cookingSpeed: 25 } },
  goldHammer: { id: 'goldHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 400, stats: { atk: 20, constructSpeed: 25 } },
  goldTongs: { id: 'goldTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 400, stats: { atk: 12, enhanceChance: 10, smithingSpeed: 25 } },
  goldRod: { id: 'goldRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 700, stats: { atk: 10, fishingSpeed: 25, fishingLuck: 25 } },

  spiritPickaxe: { id: 'spiritPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 400, stats: { atk: 16, miningSpeed: 25 } },
  spiritAxe: { id: 'spiritAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 400, stats: { atk: 16, woodSpeed: 25 } },
  spiritScythe: { id: 'spiritScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 400, stats: { atk: 16, farmSpeed: 25 } },
  spiritPan: { id: 'spiritPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 400, stats: { atk: 16, cookingSpeed: 25 } },
  spiritRod: { id: 'spiritRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 600, stats: { atk: 8, fishingSpeed: 25, fishingLuck: 25 } },

  // Tools: Steel / Elder (Lvl 25)
  steelPickaxe: { id: 'steelPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 600, stats: { atk: 25, miningSpeed: 35 } },
  steelAxe: { id: 'steelAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 600, stats: { atk: 25, woodSpeed: 35 } },
  steelScythe: { id: 'steelScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 600, stats: { atk: 25, farmSpeed: 35 } },
  steelPan: { id: 'steelPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 600, stats: { atk: 25, cookingSpeed: 35 } },
  steelHammer: { id: 'steelHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 600, stats: { atk: 30, constructSpeed: 35 } },
  steelTongs: { id: 'steelTongs', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Tongs', value: 600, stats: { atk: 18, enhanceChance: 12, smithingSpeed: 35 } },

  elderPickaxe: { id: 'elderPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 600, stats: { atk: 25, miningSpeed: 35 } },
  elderAxe: { id: 'elderAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 600, stats: { atk: 25, woodSpeed: 35 } },
  elderScythe: { id: 'elderScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 600, stats: { atk: 25, farmSpeed: 35 } },
  elderPan: { id: 'elderPan', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Utensils', value: 600, stats: { atk: 25, cookingSpeed: 35 } },
  elderRod: { id: 'elderRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 900, stats: { atk: 12, fishingSpeed: 30, fishingLuck: 40 } },
  
  // --- NEW HIGH LEVEL TOOLS (Obsidian) ---
  obsidianPickaxe: { id: 'obsidianPickaxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Pickaxe', value: 2000, stats: { atk: 40, miningSpeed: 50 } },
  obsidianAxe: { id: 'obsidianAxe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Axe', value: 2000, stats: { atk: 40, woodSpeed: 50 } },
  obsidianScythe: { id: 'obsidianScythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 2000, stats: { atk: 40, farmSpeed: 50 } },
  obsidianHammer: { id: 'obsidianHammer', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Hammer', value: 2000, stats: { atk: 50, constructSpeed: 50 } },
  obsidianRod: { id: 'obsidianRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Fish', value: 2500, stats: { atk: 20, fishingSpeed: 50, fishingLuck: 60 } },

  // Special
  magicRod: { id: 'magicRod', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Sparkles', value: 5000, stats: { atk: 20, fishingSpeed: 40, fishingLuck: 50 } },

  scythe: { id: 'scythe', type: ItemType.Equipment, slot: EquipmentSlot.MainHand, icon: 'Scissors', value: 300, stats: { atk: 10, farmSpeed: 15 } },
};
