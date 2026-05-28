import { Action, Enemy, EquipmentSlot, Item, ItemType, SkillType, Translation, CombatUpgrade, GameState, Building } from './types';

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

export const TRANSLATIONS: Translation = {
  gameTitle: { en: 'Starry Idle', zh: '星空放置' },
  offlineGains: { en: 'Offline Gains', zh: '离线收益' },
  welcomeBack: { en: 'Welcome back! While you were away:', zh: '欢迎回来！在你离开期间：' },
  level: { en: 'Level', zh: '等级' },
  inventory: { en: 'Inventory', zh: '背包' },
  skills: { en: 'Skills', zh: '技能' },
  actions: { en: 'Actions', zh: '行动' },
  start: { en: 'Start', zh: '开始' },
  stop: { en: 'Stop', zh: '停止' },
  locked: { en: 'Locked (Lvl {0})', zh: '未解锁 (等级 {0})' },
  insufficient: { en: 'Insufficient Items', zh: '材料不足' },
  speedBonus: { en: 'Speed +{0}', zh: '速度 +{0}' },
  equip: { en: 'Equip', zh: '装备' },
  unequip: { en: 'Unequip', zh: '卸下' },
  battle: { en: 'Battle', zh: '战斗' },
  talents: { en: 'Talents', zh: '天赋' },
  points: { en: 'Points', zh: '点数' },
  unlock: { en: 'Unlock', zh: '解锁' },
  maxed: { en: 'Maxed', zh: '已满' },
  exploration: { en: 'Exploration', zh: '探索' },
  production: { en: 'Production', zh: '生产' },
  victory: { en: 'Victory!', zh: '胜利！' },
  defeat: { en: 'Defeat...', zh: '失败...' },
  fighting: { en: 'Fighting...', zh: '战斗中...' },
  resting: { en: 'Resting...', zh: '休息中...' },
  resting_desc: { en: 'Recovering HP...', zh: '生命值恢复中...' },
  auto_eat: { en: 'Auto-Eat:', zh: '自动进食:' },
  none: { en: 'None', zh: '无' },
  stats: { en: 'Stats', zh: '属性' },
  hp: { en: 'HP', zh: '生命' },
  atk: { en: 'ATK', zh: '攻击' },
  def: { en: 'DEF', zh: '防御' },
  atkSpd: { en: 'Atk Spd', zh: '攻速' },
  hpRegen: { en: 'Regen', zh: '回复/秒' },
  luck: { en: 'Luck', zh: '幸运' },
  globalSpd: { en: 'Global Spd', zh: '全局速度' },
  critChance: { en: 'Crit Rate', zh: '暴击率' },
  critDmg: { en: 'Crit Dmg', zh: '暴击伤害' },
  lifesteal: { en: 'Lifesteal', zh: '吸血' },
  thorns: { en: 'Thorns', zh: '反伤' },
  resourceSave: { en: 'Conservation', zh: '节省' },
  
  prodEfficiency: { en: 'Efficiency (Global)', zh: '生产效率(全局)' },
  miningSpeed: { en: 'Mining Speed', zh: '采矿速度' },
  woodSpeed: { en: 'Woodcutting Speed', zh: '伐木速度' },
  farmSpeed: { en: 'Farming Speed', zh: '农场速度' },
  constructSpeed: { en: 'Construct Speed', zh: '建造速度' },
  craftSpeed: { en: 'Crafting Speed', zh: '制作速度' },
  smithingSpeed: { en: 'Smithing Speed', zh: '强化速度' },
  cookingSpeed: { en: 'Cooking Spd', zh: '烹饪速度' },

  enhanceChance: { en: 'Enhance Rate', zh: '强化成功率' },
  xpBonus: { en: 'XP Gain', zh: '经验获取' },

  // New UI Translations
  level_short: { en: 'Lvl', zh: 'Lv' },
  max_level: { en: 'Max Level', zh: '已满级' },
  fully_upgraded: { en: 'Fully Upgraded', zh: '已升级至最高' },
  requires: { en: 'Requires:', zh: '需求:' },
  produces: { en: 'Produces:', zh: '产出:' },
  select_skill_prompt: { en: 'Select a skill to view actions', zh: '选择左侧技能以查看行动' },
  click_to_unequip: { en: 'Click slot to unequip', zh: '点击部位以卸下' },
  val: { en: 'Val', zh: '价值' },
  auto_use: { en: 'Auto-Use', zh: '自动使用' },
  no_food: { en: 'No food in inventory', zh: '背包中无食物' },
  you: { en: 'You', zh: '你' },
  potential_loot: { en: 'Potential Loot', zh: '可能掉落' },
  log_empty: { en: 'Battle log empty...', zh: '暂无战斗日志...' },
  unlock_passive_desc: { en: 'Unlock passive combat bonuses', zh: '解锁被动战斗加成' },
  drag_pan: { en: 'Drag empty space to pan', zh: '拖动空白区域以移动' },
  unlocked_status: { en: 'Unlocked', zh: '已解锁' },
  click_unlock: { en: 'Click to Unlock', zh: '点击解锁' },
  not_enough_points: { en: 'Not Enough Points', zh: '点数不足' },
  locked_status: { en: 'Locked', zh: '未解锁' },
  your_gold: { en: 'Your Gold', zh: '持有金币' },
  close: { en: 'Close', zh: '关闭' },
  claim_rewards: { en: 'Claim Rewards', zh: '领取奖励' },
  no_progress: { en: 'No significant progress was made.', zh: '没有显著进展。' },
  experience: { en: 'Experience', zh: '经验' },
  items: { en: 'Items', zh: '物品' },
  bonuses_include: { en: '(Includes +{0}% bonus)', zh: '(包含 +{0}% 加成)' },
  next_level_label: { en: 'Next Level:', zh: '下一级:' },
  
  // Enhancement
  enhance: { en: 'Enhance', zh: '强化' },
  enhancement: { en: 'Enhancement', zh: '装备强化' },
  success_rate: { en: 'Success Rate', zh: '成功率' },
  enhance_success: { en: 'Enhancement Successful!', zh: '强化成功！' },
  enhance_fail: { en: 'Enhancement Failed...', zh: '强化失败...' },
  fail_penalty: { en: 'Level reduced by 50%', zh: '强化等级降低 50%' },
  current_stats: { en: 'Current', zh: '当前' },
  next_stats: { en: 'Next', zh: '下级' },
  select_equip_prompt: { en: 'Select an equipped item to enhance', zh: '请选择已装备的物品进行强化' },
  skill_bonus: { en: 'Skill Bonus', zh: '技能加成' },
  item_bonus: { en: 'Item Bonus', zh: '装备加成' },
  enhancing: { en: 'Enhancing...', zh: '强化中...' },
  
  // Construction
  construct: { en: 'Construct', zh: '建造' },
  upgrade: { en: 'Upgrade', zh: '升级' },
  building_level: { en: 'Building Level', zh: '建筑等级' },
  constructing: { en: 'Constructing...', zh: '建造中...' },
  
  // Filters
  filter_all: { en: 'All', zh: '全部' },
  filter_material: { en: 'Materials', zh: '加工物' },
  filter_tool: { en: 'Tools', zh: '工具' },
  filter_gear: { en: 'Equipment', zh: '装备' },

  // Shop & Market
  shop: { en: 'Marketplace', zh: '商店' },
  buy: { en: 'Buy', zh: '购买' },
  sell_one: { en: 'Right-click to Sell', zh: '右键出售' },
  sell_all: { en: 'Ctrl+Right-click: Sell Stack', zh: 'Ctrl+右键: 出售一组' },
  cost: { en: 'Cost', zh: '价格' },
  cant_afford: { en: 'Not enough Gold', zh: '金币不足' },
  sold: { en: 'Sold', zh: '已出售' },
  
  // Combat Log
  log_start_fight: { en: 'Started fighting {name}!', zh: '开始与 {name} 战斗！' },
  log_hit: { en: 'You hit {name} for {dmg} dmg.', zh: '你对 {name} 造成 {dmg} 点伤害。' },
  log_crit: { en: 'CRITICAL HIT! {dmg} dmg to {name}!', zh: '暴击！对 {name} 造成 {dmg} 点伤害！' },
  log_thorns: { en: '{name} took {dmg} thorns dmg.', zh: '{name} 受到 {dmg} 点反伤。' },
  log_lifesteal: { en: 'Drained {amount} HP.', zh: '吸取了 {amount} 点生命。' },
  log_enemy_hit: { en: '{name} hits you for {dmg} dmg.', zh: '{name} 对你造成 {dmg} 点伤害。' },
  log_victory: { en: 'Victory! Gained {xp} Combat XP.', zh: '胜利！获得 {xp} 点战斗经验。' },
  log_found_gold: { en: 'Found {amount} gold.', zh: '发现 {amount} 金币。' },
  log_found_item: { en: 'Found {amount}x {item}.', zh: '发现 {amount} 个 {item}。' },
  log_levelup: { en: 'Combat Level Up! (+1 Point)', zh: '战斗等级提升！(+1 天赋点)' },
  log_new_enemy: { en: 'A new {name} appears!', zh: '新的 {name} 出现了！' },
  log_defeat_msg: { en: 'You were defeated. Resting...', zh: '你被击败了。休息中...' },
  log_stop: { en: 'Stopped combat.', zh: '停止战斗。' },
  log_heal: { en: 'Used {item} to heal {amount} HP.', zh: '使用 {item} 恢复了 {amount} 点生命。' },
  log_regen: { en: 'Regenerated {amount} HP.', zh: '回复了 {amount} 点生命。' },

  // Resources
  egg: { en: 'Egg', zh: '鸡蛋' },
  wheat: { en: 'Wheat', zh: '小麦' },
  sugar: { en: 'Sugar', zh: '糖' },
  apple: { en: 'Apple', zh: '苹果' },
  carrot: { en: 'Carrot', zh: '胡萝卜' },
  cotton: { en: 'Cotton', zh: '棉花' },
  wood: { en: 'Wood', zh: '木材' },
  pineLog: { en: 'Pine Log', zh: '松木' },
  mapleLog: { en: 'Maple Log', zh: '枫木' },
  oakLog: { en: 'Oak Log', zh: '橡木' },
  spiritWood: { en: 'Spirit Wood', zh: '灵木' },
  elderWood: { en: 'Elder Wood', zh: '古树木' },
  plank: { en: 'Plank', zh: '木板' },
  pinePlank: { en: 'Pine Plank', zh: '松木板' },
  maplePlank: { en: 'Maple Plank', zh: '枫木板' },
  oakPlank: { en: 'Oak Plank', zh: '橡木板' },
  spiritPlank: { en: 'Spirit Plank', zh: '灵木板' },
  elderPlank: { en: 'Elder Plank', zh: '古树板' },
  stick: { en: 'Stick', zh: '木棍' },
  stone: { en: 'Stone', zh: '石头' },
  iron: { en: 'Iron Ore', zh: '铁矿石' },
  copper: { en: 'Copper Ore', zh: '铜矿石' },
  silver: { en: 'Silver Ore', zh: '银矿石' },
  goldOre: { en: 'Gold Ore', zh: '金矿石' },
  ironIngot: { en: 'Iron Ingot', zh: '铁锭' },
  copperIngot: { en: 'Copper Ingot', zh: '铜锭' },
  silverIngot: { en: 'Silver Ingot', zh: '银锭' },
  goldIngot: { en: 'Gold Ingot', zh: '金锭' },
  essence: { en: 'Monster Essence', zh: '怪物精华' },
  leather: { en: 'Leather', zh: '皮革' },
  
  // New Drops
  slimeGel: { en: 'Slime Gel', zh: '史莱姆凝胶' },
  goblinEar: { en: 'Goblin Ear', zh: '哥布林耳朵' },
  wolfFang: { en: 'Wolf Fang', zh: '狼牙' },
  bone: { en: 'Bone', zh: '骨头' },
  bearFur: { en: 'Bear Fur', zh: '熊皮' },
  batWing: { en: 'Bat Wing', zh: '蝙蝠翅膀' },
  spiderSilk: { en: 'Spider Silk', zh: '蜘蛛丝' },
  boarMeat: { en: 'Boar Meat', zh: '野猪肉' },
  boarTusk: { en: 'Boar Tusk', zh: '野猪獠牙' },
  stoneHeart: { en: 'Stone Heart', zh: '石之心' },
  ectoplasm: { en: 'Ectoplasm', zh: '灵质' },
  snakeSkin: { en: 'Snake Skin', zh: '蛇皮' },
  crabShell: { en: 'Crab Shell', zh: '蟹壳' },
  crabMeat: { en: 'Crab Meat', zh: '蟹肉' },
  livingBranch: { en: 'Living Branch', zh: '活体树枝' },
  feather: { en: 'Feather', zh: '羽毛' },
  obsidian: { en: 'Obsidian', zh: '黑曜石' },

  // Food
  friedEgg: { en: 'Fried Egg', zh: '煎蛋' },
  bread: { en: 'Bread', zh: '面包' },
  carrotStew: { en: 'Carrot Stew', zh: '胡萝卜炖肉' },
  applePie: { en: 'Apple Pie', zh: '苹果派' },
  roastPork: { en: 'Roast Pork', zh: '烤猪肉' },
  steamedCrab: { en: 'Steamed Crab', zh: '清蒸蟹' },

  // Equipment
  woodenSword: { en: 'Wooden Sword', zh: '木剑' },
  woodenShield: { en: 'Wooden Shield', zh: '木盾' },
  pineShield: { en: 'Pine Shield', zh: '松木盾' },
  mapleShield: { en: 'Maple Shield', zh: '枫木盾' },
  oakShield: { en: 'Oak Shield', zh: '橡木盾' },
  spiritShield: { en: 'Spirit Shield', zh: '灵木盾' },
  elderShield: { en: 'Elder Shield', zh: '古树盾' },
  
  woodenTunic: { en: 'Wooden Tunic', zh: '木甲' },
  pineTunic: { en: 'Pine Tunic', zh: '松木甲' },
  mapleTunic: { en: 'Maple Tunic', zh: '枫木甲' },
  oakTunic: { en: 'Oak Tunic', zh: '橡木甲' },
  spiritTunic: { en: 'Spirit Tunic', zh: '灵木甲' },
  elderTunic: { en: 'Elder Tunic', zh: '古树甲' },

  swiftDagger: { en: 'Swift Dagger', zh: '迅捷匕首' },
  wolfDagger: { en: 'Wolf Fang Dagger', zh: '狼牙匕首' },
  ironMace: { en: 'Iron Mace', zh: '铁锤' },
  ironSword: { en: 'Iron Sword', zh: '铁剑' },
  silverSword: { en: 'Silver Sword', zh: '银剑' },
  spiritStaff: { en: 'Spirit Staff', zh: '灵木法杖' },
  clothTunic: { en: 'Cloth Tunic', zh: '布衣' },
  bearTunic: { en: 'Bear Fur Tunic', zh: '熊皮衣' },
  ironArmor: { en: 'Iron Armor', zh: '铁甲' },
  goldPlate: { en: 'Gold Plate', zh: '金甲' },
  gatheringGloves: { en: 'Gathering Gloves', zh: '采集手套' },
  minerHelmet: { en: 'Miner Helmet', zh: '矿工帽' },
  boneHelmet: { en: 'Bone Helmet', zh: '骨盔' },
  critRing: { en: 'Ring of Focus', zh: '专注指环' },
  assassinCloak: { en: 'Assassin Cloak', zh: '刺客披风' },
  ancientHammer: { en: 'Ancient Hammer', zh: '远古之锤' },
  
  // New Gear
  wingedBoots: { en: 'Winged Boots', zh: '飞翼靴' },
  silkRobe: { en: 'Silk Robe', zh: '丝绸长袍' },
  tuskSpear: { en: 'Tusk Spear', zh: '獠牙长矛' },
  golemArmor: { en: 'Golem Armor', zh: '魔像铠甲' },
  ghostRing: { en: 'Ghost Ring', zh: '幽灵戒指' },
  
  snakeBoots: { en: 'Snake Boots', zh: '蛇皮靴' },
  crabHelmet: { en: 'Crab Helmet', zh: '蟹壳盔' },
  livingStaff: { en: 'Living Staff', zh: '生命法杖' },
  featherCap: { en: 'Feather Cap', zh: '羽毛帽' },
  obsidianShield: { en: 'Obsidian Shield', zh: '黑曜石盾' },

  // Tools
  stonePickaxe: { en: 'Stone Pickaxe', zh: '石镐' },
  
  copperPickaxe: { en: 'Copper Pickaxe', zh: '铜镐' },
  copperAxe: { en: 'Copper Axe', zh: '铜斧' },
  copperScythe: { en: 'Copper Scythe', zh: '铜镰刀' },
  copperPan: { en: 'Copper Pan', zh: '铜煎锅' },

  ironPickaxe: { en: 'Iron Pickaxe', zh: '铁镐' },
  ironAxe: { en: 'Iron Axe', zh: '铁斧' },
  ironScythe: { en: 'Iron Scythe', zh: '铁镰刀' },
  fryingPan: { en: 'Frying Pan', zh: '平底锅' },

  silverPickaxe: { en: 'Silver Pickaxe', zh: '银镐' },
  silverAxe: { en: 'Silver Axe', zh: '银斧' },
  silverScythe: { en: 'Silver Scythe', zh: '银镰刀' },
  silverPan: { en: 'Silver Pan', zh: '银煎锅' },

  goldPickaxe: { en: 'Gold Pickaxe', zh: '金镐' },
  goldAxe: { en: 'Gold Axe', zh: '金斧' },
  goldScythe: { en: 'Gold Scythe', zh: '金镰刀' },
  chefKnife: { en: 'Chef Knife', zh: '主厨刀' },

  steelPickaxe: { en: 'Steel Pickaxe', zh: '钢镐' },
  steelAxe: { en: 'Steel Axe', zh: '钢斧' },
  steelScythe: { en: 'Steel Scythe', zh: '钢镰刀' },
  steelPan: { en: 'Steel Pan', zh: '钢煎锅' },

  // Wood Sets Tools
  pinePickaxe: { en: 'Pine Pickaxe', zh: '松木镐' },
  pineAxe: { en: 'Pine Axe', zh: '松木斧' },
  pineScythe: { en: 'Pine Scythe', zh: '松木镰刀' },
  pinePan: { en: 'Pine Pan', zh: '松木煎锅' },

  maplePickaxe: { en: 'Maple Pickaxe', zh: '枫木镐' },
  mapleAxe: { en: 'Maple Axe', zh: '枫木斧' },
  mapleScythe: { en: 'Maple Scythe', zh: '枫木镰刀' },
  maplePan: { en: 'Maple Pan', zh: '枫木煎锅' },

  oakPickaxe: { en: 'Oak Pickaxe', zh: '橡木镐' },
  oakAxe: { en: 'Oak Axe', zh: '橡木斧' },
  oakScythe: { en: 'Oak Scythe', zh: '橡木镰刀' },
  oakPan: { en: 'Oak Pan', zh: '橡木煎锅' },

  spiritPickaxe: { en: 'Spirit Pickaxe', zh: '灵木镐' },
  spiritAxe: { en: 'Spirit Axe', zh: '灵木斧' },
  spiritScythe: { en: 'Spirit Scythe', zh: '灵木镰刀' },
  spiritPan: { en: 'Spirit Pan', zh: '灵木煎锅' },

  elderPickaxe: { en: 'Elder Pickaxe', zh: '古树镐' },
  elderAxe: { en: 'Elder Axe', zh: '古树斧' },
  elderScythe: { en: 'Elder Scythe', zh: '古树镰刀' },
  elderPan: { en: 'Elder Pan', zh: '古树煎锅' },

  // Hammers
  stoneHammer: { en: 'Stone Hammer', zh: '石锤' },
  copperHammer: { en: 'Copper Hammer', zh: '铜锤' },
  ironHammer: { en: 'Iron Hammer', zh: '铁锤' },
  silverHammer: { en: 'Silver Hammer', zh: '银锤' },
  goldHammer: { en: 'Gold Hammer', zh: '金锤' },
  steelHammer: { en: 'Steel Hammer', zh: '钢锤' },
  
  // Tongs
  stoneTongs: { en: 'Stone Tongs', zh: '石钳' },
  copperTongs: { en: 'Copper Tongs', zh: '铜钳' },
  ironTongs: { en: 'Iron Tongs', zh: '铁钳' },
  silverTongs: { en: 'Silver Tongs', zh: '银钳' },
  goldTongs: { en: 'Gold Tongs', zh: '金钳' },
  steelTongs: { en: 'Steel Tongs', zh: '钢钳' },

  scythe: { en: 'Farming Scythe', zh: '农用镰刀' },

  // Skills
  [SkillType.Smithing]: { en: 'Smithing', zh: '强化' },
  [SkillType.Construction]: { en: 'Construction', zh: '建造' },
  [SkillType.Gathering]: { en: 'Mining', zh: '采矿' },
  [SkillType.Woodcutting]: { en: 'Woodcutting', zh: '伐木' },
  [SkillType.Farming]: { en: 'Farming', zh: '农场' },
  [SkillType.Combat]: { en: 'Combat', zh: '战斗' },
  [SkillType.Crafting]: { en: 'Crafting', zh: '制作' },
  [SkillType.Cooking]: { en: 'Cooking', zh: '烹饪' },
  
  // Upgrade Tree Names
  up_core: { en: 'Awakening', zh: '觉醒' },
  
  // Offense
  up_off_1: { en: 'Might', zh: '强力' },
  up_off_2: { en: 'Precision', zh: '精准' },
  up_off_2_spd: { en: 'Alacrity', zh: '敏捷' },
  up_off_3_a: { en: 'Executioner', zh: '处刑者' },
  up_off_3_b: { en: 'Vampirism', zh: '吸血' },

  // Defense
  up_def_1: { en: 'Hardiness', zh: '坚韧' },
  up_def_2: { en: 'Iron Skin', zh: '铁皮' },
  up_def_3_a: { en: 'Spiked Armor', zh: '荆棘护甲' },
  up_def_3_b: { en: 'Regeneration', zh: '再生' },

  // Economy (Speed/Save)
  up_eco_1: { en: 'Focus', zh: '专注' },
  up_eco_2: { en: 'Mastery', zh: '精通' },
  up_eco_3_a: { en: 'Conservation', zh: '节能' },
  up_eco_3_b: { en: 'Greed', zh: '贪婪' },
  up_smithing_1: { en: 'Blacksmith', zh: '铁匠' },

  // Utility (Luck/XP)
  up_util_1: { en: 'Intellect', zh: '智力' },
  up_util_2: { en: 'Fortune', zh: '幸运' },
  up_util_3_a: { en: 'Essence Hunter', zh: '精华猎手' },

  // Upgrade Descriptions
  desc_core: { en: 'All stats +1', zh: '全属性 +1' },
  
  desc_off_1: { en: 'ATK +2', zh: '攻击 +2' },
  desc_off_2: { en: 'Crit Rate +5', zh: '暴击率 +5' },
  desc_off_2_spd: { en: 'Atk Spd +10', zh: '攻速 +10' },
  desc_off_3_a: { en: 'Crit Damage +20%', zh: '暴击伤害 +20%' },
  desc_off_3_b: { en: 'Heal 2 HP per hit', zh: '每次攻击回复 2 点生命' },

  desc_def_1: { en: 'HP +20', zh: '生命 +20' },
  desc_def_2: { en: 'DEF +2', zh: '防御 +2' },
  desc_def_3_a: { en: 'Reflect 3 DMG on hit', zh: '受击时反弹 3 点伤害' },
  desc_def_3_b: { en: 'HP Regen +2/s', zh: '生命回复 +2/秒' },

  desc_eco_1: { en: 'Efficiency +5%', zh: '效率 +5%' },
  desc_eco_2: { en: 'Efficiency +10%', zh: '效率 +10%' },
  desc_eco_3_a: { en: '10% chance to save resources', zh: '10% 概率不消耗材料' },
  desc_eco_3_b: { en: 'Drop Amount +50%', zh: '掉落数量 +50%' },

  desc_util_1: { en: 'XP Gain +10%', zh: '经验获取 +10%' },
  desc_util_2: { en: 'Drop Rate +15%', zh: '掉落率 +15%' },
  desc_util_3_a: { en: 'Essence Drop x2', zh: '精华掉落翻倍' },
  
  desc_smithing_1: { en: 'Enhance Success Rate +5%', zh: '强化成功率 +5%' },

  // Building Names
  build_tent: { en: 'Tent', zh: '帐篷' },
  build_shed: { en: 'Warehouse', zh: '仓库' },
  build_forge: { en: 'Blacksmith', zh: '铁匠铺' },
  build_kitchen: { en: 'Kitchen', zh: '厨房' },
  build_library: { en: 'Library', zh: '图书馆' },
  build_shrine: { en: 'Shrine', zh: '神龛' },

  // Building Descs
  desc_build_tent: { en: 'Restores HP over time.', zh: '持续恢复生命值。' },
  desc_build_shed: { en: 'Chance to save resources.', zh: '有几率节省材料。' },
  desc_build_forge: { en: 'Increases Enhancement success.', zh: '提高强化成功率。' },
  desc_build_kitchen: { en: 'Speeds up cooking.', zh: '加快烹饪速度。' },
  desc_build_library: { en: 'Increases XP gain.', zh: '增加经验获取。' },
  desc_build_shrine: { en: 'Increases Luck.', zh: '增加幸运值。' },


  // Action Names
  collect_eggs: { en: 'Collect Eggs', zh: '收集鸡蛋' },
  harvest_cotton: { en: 'Harvest Cotton', zh: '采集棉花' },
  harvest_wheat: { en: 'Harvest Wheat', zh: '收割小麦' },
  pick_apples: { en: 'Pick Apples', zh: '采摘苹果' },
  harvest_carrots: { en: 'Harvest Carrots', zh: '收获胡萝卜' },
  chop_oak: { en: 'Chop Oak', zh: '砍伐橡木' },
  chop_pine: { en: 'Chop Pine', zh: '砍伐松木' },
  chop_maple: { en: 'Chop Maple', zh: '砍伐枫木' },
  chop_spirit: { en: 'Chop Spirit Wood', zh: '砍伐灵木' },
  chop_elder: { en: 'Chop Elder Wood', zh: '砍伐古树' },

  mine_stone: { en: 'Mine Stone', zh: '开采石头' },
  mine_iron: { en: 'Mine Iron', zh: '开采铁矿' },
  mine_copper: { en: 'Mine Copper', zh: '开采铜矿' },
  mine_silver: { en: 'Mine Silver', zh: '开采银矿' },
  mine_gold: { en: 'Mine Gold', zh: '开采金矿' },
  
  craft_stick: { en: 'Craft Sticks', zh: '制作木棍' },
  craft_plank: { en: 'Saw Planks', zh: '锯木板' },
  saw_pine: { en: 'Saw Pine Planks', zh: '锯松木板' },
  saw_maple: { en: 'Saw Maple Planks', zh: '锯枫木板' },
  saw_oak: { en: 'Saw Oak Planks', zh: '锯橡木板' },
  saw_spirit: { en: 'Saw Spirit Planks', zh: '锯灵木板' },
  saw_elder: { en: 'Saw Elder Planks', zh: '锯古树板' },

  smelt_iron: { en: 'Smelt Iron', zh: '冶炼铁锭' },
  smelt_copper: { en: 'Smelt Copper', zh: '冶炼铜锭' },
  smelt_silver: { en: 'Smelt Silver', zh: '冶炼银锭' },
  smelt_gold: { en: 'Smelt Gold', zh: '冶炼金锭' },
  
  craft_wooden_sword: { en: 'Craft Wooden Sword', zh: '制作木剑' },
  craft_wooden_shield: { en: 'Craft Wooden Shield', zh: '制作木盾' },
  craft_wooden_tunic: { en: 'Craft Wooden Tunic', zh: '制作木甲' },
  
  craft_pine_shield: { en: 'Craft Pine Shield', zh: '制作松木盾' },
  craft_maple_shield: { en: 'Craft Maple Shield', zh: '制作枫木盾' },
  craft_oak_shield: { en: 'Craft Oak Shield', zh: '制作橡木盾' },
  craft_spirit_shield: { en: 'Craft Spirit Shield', zh: '制作灵木盾' },
  craft_elder_shield: { en: 'Craft Elder Shield', zh: '制作古树盾' },

  craft_cloth_tunic: { en: 'Craft Cloth Tunic', zh: '制作布衣' },
  craft_pine_tunic: { en: 'Craft Pine Tunic', zh: '制作松木甲' },
  craft_maple_tunic: { en: 'Craft Maple Tunic', zh: '制作枫木甲' },
  craft_oak_tunic: { en: 'Craft Oak Tunic', zh: '制作橡木甲' },
  craft_spirit_tunic: { en: 'Craft Spirit Tunic', zh: '制作灵木甲' },
  craft_elder_tunic: { en: 'Craft Elder Tunic', zh: '制作古树甲' },

  craft_iron_sword: { en: 'Craft Iron Sword', zh: '制作铁剑' },
  craft_silver_sword: { en: 'Craft Silver Sword', zh: '制作银剑' },
  craft_spirit_staff: { en: 'Craft Spirit Staff', zh: '制作灵木法杖' },
  craft_iron_armor: { en: 'Craft Iron Armor', zh: '制作铁甲' },
  craft_gold_plate: { en: 'Craft Gold Plate', zh: '制作金甲' },
  
  craft_stone_pickaxe: { en: 'Craft Stone Pickaxe', zh: '制作石镐' },
  
  craft_copper_pickaxe: { en: 'Craft Copper Pickaxe', zh: '制作铜镐' },
  craft_copper_axe: { en: 'Craft Copper Axe', zh: '制作铜斧' },
  craft_copper_scythe: { en: 'Craft Copper Scythe', zh: '制作铜镰刀' },
  craft_copper_pan: { en: 'Craft Copper Pan', zh: '制作铜煎锅' },

  craft_pine_pickaxe: { en: 'Craft Pine Pickaxe', zh: '制作松木镐' },
  craft_pine_axe: { en: 'Craft Pine Axe', zh: '制作松木斧' },
  craft_pine_scythe: { en: 'Craft Pine Scythe', zh: '制作松木镰刀' },
  craft_pine_pan: { en: 'Craft Pine Pan', zh: '制作松木煎锅' },

  craft_iron_pickaxe: { en: 'Craft Iron Pickaxe', zh: '制作铁镐' },
  craft_iron_axe: { en: 'Craft Iron Axe', zh: '制作铁斧' },
  craft_iron_scythe: { en: 'Craft Iron Scythe', zh: '制作铁镰刀' },
  craft_frying_pan: { en: 'Craft Frying Pan', zh: '制作平底锅' },

  craft_maple_pickaxe: { en: 'Craft Maple Pickaxe', zh: '制作枫木镐' },
  craft_maple_axe: { en: 'Craft Maple Axe', zh: '制作枫木斧' },
  craft_maple_scythe: { en: 'Craft Maple Scythe', zh: '制作枫木镰刀' },
  craft_maple_pan: { en: 'Craft Maple Pan', zh: '制作枫木煎锅' },

  craft_silver_pickaxe: { en: 'Craft Silver Pickaxe', zh: '制作银镐' },
  craft_silver_axe: { en: 'Craft Silver Axe', zh: '制作银斧' },
  craft_silver_scythe: { en: 'Craft Silver Scythe', zh: '制作银镰刀' },
  craft_silver_pan: { en: 'Craft Silver Pan', zh: '制作银煎锅' },

  craft_oak_pickaxe: { en: 'Craft Oak Pickaxe', zh: '制作橡木镐' },
  craft_oak_axe: { en: 'Craft Oak Axe', zh: '制作橡木斧' },
  craft_oak_scythe: { en: 'Craft Oak Scythe', zh: '制作橡木镰刀' },
  craft_oak_pan: { en: 'Craft Oak Pan', zh: '制作橡木煎锅' },

  craft_gold_pickaxe: { en: 'Craft Gold Pickaxe', zh: '制作金镐' },
  craft_gold_axe: { en: 'Craft Gold Axe', zh: '制作金斧' },
  craft_gold_scythe: { en: 'Craft Gold Scythe', zh: '制作金镰刀' },
  craft_chef_knife: { en: 'Craft Chef Knife', zh: '制作主厨刀' },

  craft_spirit_pickaxe: { en: 'Craft Spirit Pickaxe', zh: '制作灵木镐' },
  craft_spirit_axe: { en: 'Craft Spirit Axe', zh: '制作灵木斧' },
  craft_spirit_scythe: { en: 'Craft Spirit Scythe', zh: '制作灵木镰刀' },
  craft_spirit_pan: { en: 'Craft Spirit Pan', zh: '制作灵木煎锅' },
  
  craft_steel_pickaxe: { en: 'Craft Steel Pickaxe', zh: '制作钢镐' },
  craft_steel_axe: { en: 'Craft Steel Axe', zh: '制作钢斧' },
  craft_steel_scythe: { en: 'Craft Steel Scythe', zh: '制作钢镰刀' },
  craft_steel_pan: { en: 'Craft Steel Pan', zh: '制作钢煎锅' },

  craft_elder_pickaxe: { en: 'Craft Elder Pickaxe', zh: '制作古树镐' },
  craft_elder_axe: { en: 'Craft Elder Axe', zh: '制作古树斧' },
  craft_elder_scythe: { en: 'Craft Elder Scythe', zh: '制作古树镰刀' },
  craft_elder_pan: { en: 'Craft Elder Pan', zh: '制作古树煎锅' },
  
  // New Tool Recipes
  craft_stone_hammer: { en: 'Craft Stone Hammer', zh: '制作石锤' },
  craft_stone_tongs: { en: 'Craft Stone Tongs', zh: '制作石钳' },
  craft_copper_hammer: { en: 'Craft Copper Hammer', zh: '制作铜锤' },
  craft_copper_tongs: { en: 'Craft Copper Tongs', zh: '制作铜钳' },
  craft_iron_hammer: { en: 'Craft Iron Hammer', zh: '制作铁锤' },
  craft_iron_tongs: { en: 'Craft Iron Tongs', zh: '制作铁钳' },
  craft_silver_hammer: { en: 'Craft Silver Hammer', zh: '制作银锤' },
  craft_silver_tongs: { en: 'Craft Silver Tongs', zh: '制作银钳' },
  craft_gold_hammer: { en: 'Craft Gold Hammer', zh: '制作金锤' },
  craft_gold_tongs: { en: 'Craft Gold Tongs', zh: '制作金钳' },
  craft_steel_hammer: { en: 'Craft Steel Hammer', zh: '制作钢锤' },
  craft_steel_tongs: { en: 'Craft Steel Tongs', zh: '制作钢钳' },

  craft_scythe: { en: 'Craft Scythe', zh: '制作镰刀' },
  
  craft_swift_dagger: { en: 'Craft Swift Dagger', zh: '制作迅捷匕首' },
  craft_wolf_dagger: { en: 'Craft Wolf Dagger', zh: '制作狼牙匕首' },
  craft_bone_helmet: { en: 'Craft Bone Helmet', zh: '制作骨盔' },
  craft_bear_tunic: { en: 'Craft Bear Tunic', zh: '制作熊皮衣' },
  craft_iron_mace: { en: 'Craft Iron Mace', zh: '制作铁锤' },
  craft_crit_ring: { en: 'Craft Ring of Focus', zh: '制作专注指环' },
  craft_assassin_cloak: { en: 'Craft Assassin Cloak', zh: '制作刺客披风' },
  
  // New Gear Recipes
  craft_winged_boots: { en: 'Craft Winged Boots', zh: '制作飞翼靴' },
  craft_silk_robe: { en: 'Craft Silk Robe', zh: '制作丝绸长袍' },
  craft_tusk_spear: { en: 'Craft Tusk Spear', zh: '制作獠牙长矛' },
  craft_golem_armor: { en: 'Craft Golem Armor', zh: '制作魔像铠甲' },
  craft_ghost_ring: { en: 'Craft Ghost Ring', zh: '制作幽灵戒指' },
  
  cook_fried_egg: { en: 'Cook Fried Egg', zh: '烹饪煎蛋' },
  cook_sugar: { en: 'Refine Sugar', zh: '提炼糖' },
  cook_bread: { en: 'Bake Bread', zh: '烘焙面包' },
  cook_stew: { en: 'Cook Stew', zh: '炖菜' },
  cook_apple_pie: { en: 'Bake Apple Pie', zh: '烤苹果派' },
  cook_roast_pork: { en: 'Roast Pork', zh: '烤猪肉' },
  cook_steamed_crab: { en: 'Steamed Crab', zh: '清蒸蟹' },
  
  // Item Type Descriptions
  type_desc_resource: { en: 'Resource used for crafting.', zh: '用于制作物品的材料。' },
  type_desc_equipment: { en: 'Equip to boost stats.', zh: '装备以提升角色属性。' },
  type_desc_consumable: { en: 'Restores HP when low.', zh: '生命值不足时自动恢复。' },
  type_desc_currency: { en: 'Used for trading.', zh: '用于交易的货币。' },

  // Specific Item Descriptions
  desc_gold: { en: 'Currency used for trading.', zh: '用于交易的通用货币。' },
  desc_egg: { en: 'Used to cook Fried Eggs.', zh: '用于烹饪煎蛋。' },
  desc_wheat: { en: 'Used to bake Bread and refine Sugar.', zh: '用于烘焙面包和提炼糖。' },
  desc_apple: { en: 'Eat raw or bake Apple Pie.', zh: '生吃或烤制苹果派。' },
  desc_carrot: { en: 'Eat raw or cook Stew.', zh: '生吃或制作炖菜。' },
  desc_sugar: { en: 'Sweet ingredient for pastries.', zh: '用于制作糕点的甜味原料。' },
  desc_cotton: { en: 'Used to craft Cloth Tunic.', zh: '用于制作布衣。' },
  desc_wood: { en: 'Basic material for crafting.', zh: '用于制作的基础材料。' },
  desc_pineLog: { en: 'Higher quality wood.', zh: '更高品质的木材。' },
  desc_mapleLog: { en: 'Hard and durable wood.', zh: '坚硬耐用的木材。' },
  desc_oakLog: { en: 'Strong and heavy wood.', zh: '强韧厚重的木材。' },
  desc_spiritWood: { en: 'Wood infused with magic.', zh: '注入了魔法的木材。' },
  desc_elderWood: { en: 'Ancient wood from the world tree.', zh: '来自世界之树的古老木材。' },
  
  desc_stone: { en: 'Used to craft tools.', zh: '用于制作工具。' },
  desc_iron: { en: 'Smelt into Iron Ingots.', zh: '可冶炼成铁锭。' },
  desc_copper: { en: 'Smelt into Copper Ingots.', zh: '可冶炼成铜锭。' },
  desc_silver: { en: 'Rare ore, smelt into Silver Ingots.', zh: '稀有矿石，可冶炼成银锭。' },
  desc_goldOre: { en: 'Precious ore, smelt into Gold Ingots.', zh: '珍贵矿石，可冶炼成金锭。' },
  
  desc_plank: { en: 'Processed wood for construction.', zh: '用于建造的加工木材。' },
  desc_pinePlank: { en: 'Processed pine wood.', zh: '加工过的松木。' },
  