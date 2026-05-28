


import { SkillType, Translation } from '../types';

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
  fishingSpeed: { en: 'Fishing Speed', zh: '钓鱼速度' },
  fishingLuck: { en: 'Fishing Luck', zh: '钓鱼稀有率' },

  enhanceChance: { en: 'Enhance Rate', zh: '强化成功率' },
  xpBonus: { en: 'XP Gain', zh: '经验获取' },
  dodge: { en: 'Dodge', zh: '闪避率' },
  dropRate: { en: 'Drop Rate', zh: '战斗掉落' },

  // Stats Tooltips
  stat_desc_atk: { en: 'Attack Damage', zh: '攻击力' },
  stat_desc_def: { en: 'Defense', zh: '防御力' },
  stat_desc_hp: { en: 'Health Points', zh: '生命值' },
  stat_desc_atkSpd: { en: 'Attack Speed Rating', zh: '攻击速度' },
  stat_desc_critChance: { en: 'Critical Hit Rate', zh: '暴击率' },
  stat_desc_critDmg: { en: 'Critical Hit Damage', zh: '暴击伤害' },
  stat_desc_lifesteal: { en: 'HP Heal per Hit', zh: '攻击吸血' },
  stat_desc_thorns: { en: 'Damage Reflection', zh: '伤害反弹' },
  stat_desc_prodEfficiency: { en: 'Global Efficiency Bonus', zh: '全局效率加成' },
  stat_desc_resourceSave: { en: 'Chance to save ingredients', zh: '材料节省概率' },
  stat_desc_enhanceChance: { en: 'Enhancement Success Multiplier', zh: '强化成功率加成' },
  stat_desc_hpRegen: { en: 'HP Regeneration', zh: '生命回复' },
  stat_desc_luck: { en: 'Luck (Drop Rate)', zh: '幸运 (掉落率)' },
  
  // Code Modal
  enter_code: { en: 'Enter Code', zh: '输入代码' },
  code_placeholder: { en: 'Type code...', zh: '输入代码...' },
  cancel: { en: 'Cancel', zh: '取消' },
  confirm: { en: 'Confirm', zh: '确认' },

  // Achievement Titles (Generic)
  achievements: { en: 'Achievements', zh: '成就' },
  ach_skill_title: { en: '{0} Mastery {1}', zh: '{0}大师 {1}' }, // e.g. Mining Mastery 10
  ach_skill_desc: { en: 'Reach Level {0} in {1}.', zh: '在{1}技能中达到 {0} 级。' },
  
  ach_wealth_title: { en: 'Tycoon', zh: '大亨' },
  ach_wealth_desc: { en: 'Earn a total of {0} gold.', zh: '累计获得 {0} 金币。' },
  
  ach_slayer_title: { en: 'Slayer', zh: '杀手' },
  ach_slayer_desc: { en: 'Kill {0} enemies total.', zh: '累计击杀 {0} 个敌人。' },
  
  ach_hunter_title: { en: 'Hunter: {0}', zh: '猎人: {0}' },
  ach_hunter_desc: { en: 'Kill {0} {1}s.', zh: '击杀 {0} 个 {1}。' },
  
  ach_crafter_title: { en: 'Crafter', zh: '巧匠' },
  ach_crafter_desc: { en: 'Craft {0} items total.', zh: '累计制作 {0} 个物品。' },
  
  ach_gatherer_title: { en: 'Gatherer', zh: '采集者' },
  ach_gatherer_desc: { en: 'Gather {0} resources.', zh: '采集 {0} 个资源。' },
  
  ach_enhance_title: { en: 'Blacksmith', zh: '铁匠大师' },
  ach_enhance_desc: { en: 'Enhance an item to level +{0}.', zh: '将一件装备强化至 +{0}。' },
  
  ach_time_title: { en: 'Dedicated', zh: '持之以恒' },
  ach_time_desc: { en: 'Play for {0} seconds.', zh: '游玩 {0} 秒。' },
  
  ach_collector_title: { en: 'Gem Collector', zh: '宝石收藏家' },
  ach_collector_desc: { en: 'Hold {0} Gems at once.', zh: '同时拥有 {0} 个宝石。' },
  
  ach_unlocked: { en: 'Achievement Unlocked!', zh: '成就解锁！' },
  ach_progress: { en: 'Progress', zh: '进度' },
  ach_completed: { en: 'Completed', zh: '已完成' },
  ach_reward: { en: 'Reward', zh: '奖励' },
  ach_filter_all: { en: 'All', zh: '全部' },
  ach_filter_unlocked: { en: 'Unlocked', zh: '已解锁' },
  ach_filter_locked: { en: 'Locked', zh: '未解锁' },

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
  show_more: { en: 'Show More', zh: '更多属性' },
  show_less: { en: 'Show Less', zh: '收起' },
  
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
  
  // Fishing
  cast_line: { en: 'Cast Line', zh: '抛竿钓鱼' },
  waiting_for_bite: { en: 'Waiting for bite...', zh: '等待咬钩...' },
  reel_in: { en: 'Reeling in...', zh: '收杆中...' },
  select_bait: { en: 'Select Bait:', zh: '选择鱼饵:' },
  no_bait: { en: 'No Bait', zh: '无鱼饵' },
  bait_power: { en: 'Bait Power: {0}', zh: '鱼饵效力: {0}' },
  fishing_desc: { en: 'Catch any item in the game! Rarer items are harder to catch.', zh: '钓取游戏中的任何物品！越稀有的物品越难钓到。' },
  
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
  log_dodge: { en: 'Dodged {name}\'s attack!', zh: '闪避了 {name} 的攻击！' },
  log_dodge_heal: { en: 'Elusive Healing: +{amount} HP!', zh: '闪避治疗: +{amount} 生命！' },
  log_block: { en: 'Blocked {name}\'s attack! ({dmg} dmg)', zh: '格挡了 {name} 的攻击！(受到 {dmg})' },
  
  // Enemies
  slime: { en: 'Slime', zh: '史莱姆' },
  bat: { en: 'Bat', zh: '蝙蝠' },
  snake: { en: 'Snake', zh: '蛇' },
  goblin: { en: 'Goblin', zh: '哥布林' },
  crab: { en: 'Crab', zh: '螃蟹' },
  spider: { en: 'Spider', zh: '蜘蛛' },
  wolf: { en: 'Wolf', zh: '狼' },
  boar: { en: 'Boar', zh: '野猪' },
  bandit: { en: 'Bandit', zh: '强盗' },
  skeleton: { en: 'Skeleton', zh: '骷髅' },
  treant: { en: 'Treant', zh: '树人' },
  golem: { en: 'Golem', zh: '魔像' },
  bear: { en: 'Bear', zh: '熊' },
  harpy: { en: 'Harpy', zh: '鹰身女妖' },
  ghost: { en: 'Ghost', zh: '幽灵' },
  orc: { en: 'Orc', zh: '兽人' },
  obsidianGolem: { en: 'Obsidian Golem', zh: '黑曜石魔像' },

  // Talent Tree Names
  up_core: { en: 'Awakening', zh: '觉醒' },
  desc_core: { en: 'The beginning.', zh: '旅程的开始。' },

  up_off_str_1: { en: 'Strength I', zh: '力量 I' },
  up_off_str_2: { en: 'Strength II', zh: '力量 II' },
  up_off_str_3: { en: 'Strength III', zh: '力量 III' },
  up_off_str_4: { en: 'Strength IV', zh: '力量 IV' },
  
  up_off_spd_1: { en: 'Agility I', zh: '敏捷 I' },
  up_off_spd_2: { en: 'Agility II', zh: '敏捷 II' },
  up_off_spd_3: { en: 'Agility III', zh: '敏捷 III' },
  up_off_spd_4: { en: 'Agility IV', zh: '敏捷 IV' },

  up_off_crit_1: { en: 'Precision I', zh: '精准 I' },
  up_off_crit_2: { en: 'Precision II', zh: '精准 II' },
  up_off_crit_3: { en: 'Precision III', zh: '精准 III' },
  up_off_crit_4: { en: 'Precision IV', zh: '精准 IV' },

  up_off_cd_1: { en: 'Lethality I', zh: '致命 I' },
  up_off_cd_2: { en: 'Lethality II', zh: '致命 II' },
  up_off_cd_3: { en: 'Lethality III', zh: '致命 III' },
  up_off_cd_4: { en: 'Lethality IV', zh: '致命 IV' },

  // Defense Names
  up_def_vit_1: { en: 'Vitality I', zh: '活力 I' },
  up_def_vit_2: { en: 'Vitality II', zh: '活力 II' },
  up_def_vit_3: { en: 'Vitality III', zh: '活力 III' },
  up_def_vit_4: { en: 'Vitality IV', zh: '活力 IV' },

  up_def_arm_1: { en: 'Armor I', zh: '护甲 I' },
  up_def_arm_2: { en: 'Armor II', zh: '护甲 II' },
  up_def_arm_3: { en: 'Armor III', zh: '护甲 III' },
  up_def_arm_4: { en: 'Armor IV', zh: '护甲 IV' },

  up_def_reg_1: { en: 'Recovery I', zh: '恢复 I' },
  up_def_reg_2: { en: 'Recovery II', zh: '恢复 II' },
  up_def_reg_3: { en: 'Recovery III', zh: '恢复 III' },
  up_def_reg_4: { en: 'Recovery IV', zh: '恢复 IV' },

  up_def_eva_1: { en: 'Evasion I', zh: '闪避 I' },
  up_def_eva_2: { en: 'Evasion II', zh: '闪避 II' },
  up_def_eva_3: { en: 'Evasion III', zh: '闪避 III' },
  up_def_eva_4: { en: 'Evasion IV', zh: '闪避 IV' },

  // Special Talents
  spec_vamp: { en: 'Vampirism', zh: '吸血' },
  desc_spec_vamp: { en: 'Heal 20% of damage dealt.', zh: '回复造成伤害的 20% 生命值。' },

  spec_thorns: { en: 'Spiked Armor', zh: '荆棘护甲' },
  desc_spec_thorns: { en: 'Reflect 20% of damage taken.', zh: '反弹 20% 受到的伤害。' },

  spec_pierce: { en: 'Armor Pierce', zh: '护甲穿透' },
  desc_spec_pierce: { en: 'Ignore 30% of enemy defense.', zh: '无视敌人 30% 的防御力。' },

  spec_frenzy: { en: 'Frenzy', zh: '狂热' },
  desc_spec_frenzy: { en: 'Crits grant stackable Attack Speed for 5s.', zh: '暴击时获得持续 5 秒的可叠加攻速增益。' },

  spec_titan: { en: 'Titan Strength', zh: '泰坦之力' },
  desc_spec_titan: { en: 'Gain 10% of Max HP as Attack.', zh: '获得相当于 10% 最大生命值的攻击力。' },

  spec_heal_dodge: { en: 'Elusive Healing', zh: '闪避治疗' },
  desc_spec_heal_dodge: { en: 'Heal 10 HP on successful dodge.', zh: '闪避成功时回复 10 点生命。' },

  // Minor Desc Patterns
  desc_off_atk_2: { en: 'Attack +2', zh: '攻击 +2' },
  desc_off_atk_4: { en: 'Attack +4', zh: '攻击 +4' },
  desc_off_atk_6: { en: 'Attack +6', zh: '攻击 +6' },
  desc_off_atk_8: { en: 'Attack +8', zh: '攻击 +8' },
  
  desc_off_spd_5: { en: 'Attack Speed +5', zh: '攻速 +5' },
  desc_off_spd_10: { en: 'Attack Speed +10', zh: '攻速 +10' },
  desc_off_spd_15: { en: 'Attack Speed +15', zh: '攻速 +15' },
  desc_off_spd_20: { en: 'Attack Speed +20', zh: '攻速 +20' },

  desc_off_crit_5: { en: 'Crit Rate +5%', zh: '暴击率 +5%' },
  desc_off_crit_10: { en: 'Crit Rate +10%', zh: '暴击率 +10%' },
  desc_off_crit_15: { en: 'Crit Rate +15%', zh: '暴击率 +15%' },
  desc_off_crit_20: { en: 'Crit Rate +20%', zh: '暴击率 +20%' },

  desc_off_cd_20: { en: 'Crit Damage +20%', zh: '暴击伤害 +20%' },
  desc_off_cd_40: { en: 'Crit Damage +40%', zh: '暴击伤害 +40%' },
  desc_off_cd_60: { en: 'Crit Damage +60%', zh: '暴击伤害 +60%' },
  desc_off_cd_80: { en: 'Crit Damage +80%', zh: '暴击伤害 +80%' },

  desc_def_hp_10: { en: 'HP +10', zh: '生命 +10' },
  desc_def_hp_20: { en: 'HP +20', zh: '生命 +20' },
  desc_def_hp_30: { en: 'HP +30', zh: '生命 +30' },
  desc_def_hp_40: { en: 'HP +40', zh: '生命 +40' },

  desc_def_def_2: { en: 'Def +2', zh: '防御 +2' },
  desc_def_def_4: { en: 'Def +4', zh: '防御 +4' },
  desc_def_def_6: { en: 'Def +6', zh: '防御 +6' },
  desc_def_def_8: { en: 'Def +8', zh: '防御 +8' },

  desc_def_reg_2: { en: 'Regen +2', zh: '回复 +2' },
  desc_def_reg_4: { en: 'Regen +4', zh: '回复 +4' },
  desc_def_reg_6: { en: 'Regen +6', zh: '回复 +6' },
  desc_def_reg_8: { en: 'Regen +8', zh: '回复 +8' },

  desc_def_eva_5: { en: 'Dodge +5%', zh: '闪避 +5%' },
  desc_def_eva_10: { en: 'Dodge +10%', zh: '闪避 +10%' },
  desc_def_eva_15: { en: 'Dodge +15%', zh: '闪避 +15%' },
  desc_def_eva_20: { en: 'Dodge +20%', zh: '闪避 +20%' },

  // Production Tree Nodes
  up_prod_gather_1: { en: 'Gatherer I', zh: '采集 I' },
  desc_prod_gather_10: { en: 'Mining Speed +10%', zh: '采矿速度提高 10%' },
  up_prod_gather_2: { en: 'Gatherer II', zh: '采集 II' },
  desc_prod_gather_15: { en: 'Mining Speed +15%', zh: '采矿速度提高 15%' },

  up_prod_wood_1: { en: 'Lumberjack I', zh: '伐木 I' },
  desc_prod_wood_10: { en: 'Woodcutting Speed +10%', zh: '伐木速度提高 10%' },
  up_prod_wood_2: { en: 'Lumberjack II', zh: '伐木 II' },
  desc_prod_wood_15: { en: 'Woodcutting Speed +15%', zh: '伐木速度提高 15%' },

  up_prod_craft_1: { en: 'Artisan I', zh: '工匠 I' },
  desc_prod_craft_10: { en: 'Crafting Speed +10%', zh: '制作速度提高 10%' },
  up_prod_craft_2: { en: 'Artisan II', zh: '工匠 II' },
  desc_prod_craft_15: { en: 'Crafting Speed +15%', zh: '制作速度提高 15%' },

  up_prod_smith_1: { en: 'Blacksmith I', zh: '铁匠 I' },
  desc_prod_smith_10: { en: 'Smithing Speed +10%', zh: '强化速度提高 10%' },
  up_prod_smith_2: { en: 'Blacksmith II', zh: '铁匠 II' },
  desc_prod_smith_15: { en: 'Smithing Speed +15%', zh: '强化速度提高 15%' },

  up_prod_enhance_1: { en: 'Enhancer I', zh: '精炼 I' },
  desc_prod_enhance_5: { en: 'Enhance Success +5%', zh: '强化成功率提高 5%' },
  up_prod_enhance_2: { en: 'Enhancer II', zh: '精炼 II' },
  desc_prod_enhance_10: { en: 'Enhance Success +10%', zh: '强化成功率提高 10%' },

  up_prod_farm_1: { en: 'Farmer I', zh: '农夫 I' },
  desc_prod_farm_10: { en: 'Farming Speed +10%', zh: '农场速度提高 10%' },
  up_prod_farm_2: { en: 'Farmer II', zh: '农夫 II' },
  desc_prod_farm_15: { en: 'Farming Speed +15%', zh: '农场速度提高 15%' },

  up_prod_fish_1: { en: 'Angler I', zh: '渔夫 I' },
  desc_prod_fish_10: { en: 'Fishing Speed +10%', zh: '钓鱼速度提高 10%' },
  up_prod_fish_2: { en: 'Angler II', zh: '渔夫 II' },
  desc_prod_fish_15: { en: 'Fishing Speed +15%', zh: '钓鱼速度提高 15%' },

  up_prod_fish_rare_1: { en: 'Lucky Hook I', zh: '幸运钩 I' },
  desc_prod_fish_rare_5: { en: 'Rare Fish Chance +5%', zh: '稀有鱼概率提高 5%' },
  up_prod_fish_rare_2: { en: 'Lucky Hook II', zh: '幸运钩 II' },
  desc_prod_fish_rare_10: { en: 'Rare Fish Chance +10%', zh: '稀有鱼概率提高 10%' },

  up_prod_build_1: { en: 'Builder I', zh: '建筑师 I' },
  desc_prod_build_5: { en: 'Construction Speed +5%', zh: '建造速度提高 5%' },
  up_prod_build_2: { en: 'Builder II', zh: '建筑师 II' },
  desc_prod_build_10: { en: 'Construction Speed +10%', zh: '建造速度提高 10%' },

  up_prod_save_1: { en: 'Thrift I', zh: '节俭 I' },
  desc_prod_save_5: { en: 'Resource Save +5%', zh: '材料节省概率提高 5%' },
  up_prod_save_2: { en: 'Thrift II', zh: '节俭 II' },
  desc_prod_save_10: { en: 'Resource Save +10%', zh: '材料节省概率提高 10%' },

  up_prod_drop_1: { en: 'Scavenger I', zh: '拾荒者 I' },
  desc_prod_drop_30: { en: 'Combat Drop Rate +30%', zh: '战斗掉落率提高 30%' },
  up_prod_drop_2: { en: 'Scavenger II', zh: '拾荒者 II' },
  desc_prod_drop_60: { en: 'Combat Drop Rate +60%', zh: '战斗掉落率提高 60%' },
  
  // New Stone Tools
  stoneAxe: { en: 'Stone Axe', zh: '石斧' },
  stoneScythe: { en: 'Stone Scythe', zh: '石镰刀' },
  stonePan: { en: 'Stone Pan', zh: '石煎锅' },
  
  craft_stone_axe: { en: 'Craft Stone Axe', zh: '制作石斧' },
  craft_stone_scythe: { en: 'Craft Stone Scythe', zh: '制作石镰刀' },
  craft_stone_pan: { en: 'Craft Stone Pan', zh: '制作石煎锅' },

  // New Equipment Names
  slimeHelmet: { en: 'Slime Helmet', zh: '史莱姆头盔' },
  slimeTunic: { en: 'Slime Tunic', zh: '史莱姆上衣' },
  slimeBoots: { en: 'Slime Boots', zh: '史莱姆靴子' },
  
  goblinDagger: { en: 'Goblin Dagger', zh: '哥布林匕首' },
  goblinShield: { en: 'Goblin Shield', zh: '哥布林盾牌' },
  goblinBoots: { en: 'Goblin Boots', zh: '哥布林靴子' },

  wolfHelmet: { en: 'Wolf Helmet', zh: '狼头盔' },
  wolfTunic: { en: 'Wolf Tunic', zh: '狼皮衣' },
  wolfBoots: { en: 'Wolf Boots', zh: '狼皮靴' },

  boneTunic: { en: 'Bone Armor', zh: '白骨护甲' },
  boneBoots: { en: 'Bone Boots', zh: '白骨战靴' },
  boneShield: { en: 'Bone Shield', zh: '白骨盾牌' },
  boneSword: { en: 'Bone Sword', zh: '白骨剑' },

  bearHelmet: { en: 'Bear Helmet', zh: '熊头盔' },
  bearBoots: { en: 'Bear Boots', zh: '熊皮靴' },
  bearGloves: { en: 'Bear Gloves', zh: '熊皮手套' },

  batMask: { en: 'Bat Mask', zh: '蝙蝠面具' },
  batCloak: { en: 'Bat Cloak', zh: '蝙蝠披风' },
  batBoots: { en: 'Bat Boots', zh: '蝙蝠靴' },

  spiderHood: { en: 'Spider Hood', zh: '蛛丝兜帽' },
  spiderRobe: { en: 'Spider Robe', zh: '蛛丝长袍' },
  spiderGloves: { en: 'Spider Gloves', zh: '蛛丝手套' },

  boarHelm: { en: 'Boar Helm', zh: '野猪头盔' },
  boarArmor: { en: 'Boar Armor', zh: '野猪护甲' },
  boarBoots: { en: 'Boar Boots', zh: '野猪靴子' },

  snakeHelmet: { en: 'Snake Helmet', zh: '蛇鳞头盔' },
  snakeArmor: { en: 'Snake Armor', zh: '蛇鳞护甲' },

  crabArmor: { en: 'Crab Armor', zh: '蟹壳护甲' },
  crabBoots: { en: 'Crab Boots', zh: '蟹壳靴' },
  crabShield: { en: 'Crab Shield', zh: '蟹壳盾' },

  livingHelm: { en: 'Living Helm', zh: '活体头盔' },
  livingArmor: { en: 'Living Armor', zh: '活体护甲' },
  livingBoots: { en: 'Living Boots', zh: '活体靴子' },

  obsidianHelmet: { en: 'Obsidian Helm', zh: '黑曜石盔' },
  obsidianArmor: { en: 'Obsidian Armor', zh: '黑曜石甲' },
  obsidianBoots: { en: 'Obsidian Boots', zh: '黑曜石靴' },

  spectralHood: { en: 'Spectral Hood', zh: '幽灵兜帽' },
  spectralRobes: { en: 'Spectral Robes', zh: '幽灵长袍' },

  featherRobes: { en: 'Feather Robes', zh: '羽毛长袍' },
  featherBoots: { en: 'Feather Boots', zh: '羽毛靴' },

  // New High Level Translations
  obsidianPickaxe: { en: 'Obsidian Pickaxe', zh: '黑曜石镐' },
  obsidianAxe: { en: 'Obsidian Axe', zh: '黑曜石斧' },
  obsidianScythe: { en: 'Obsidian Scythe', zh: '黑曜石镰刀' },
  obsidianHammer: { en: 'Obsidian Hammer', zh: '黑曜石锤' },
  obsidianRod: { en: 'Obsidian Rod', zh: '黑曜石钓竿' },
  
  obsidianSword: { en: 'Obsidian Sword', zh: '黑曜石剑' },
  crystalSword: { en: 'Crystal Sword', zh: '水晶剑' },
  elderBow: { en: 'Elder Bow', zh: '古树弓' },
  phantomBlade: { en: 'Phantom Blade', zh: '幽灵之刃' },
  titanMaul: { en: 'Titan Maul', zh: '泰坦战锤' },
  warlordAxe: { en: 'Warlord Axe', zh: '军阀巨斧' },

  crystalHelm: { en: 'Crystal Helm', zh: '水晶头盔' },
  crystalArmor: { en: 'Crystal Armor', zh: '水晶铠甲' },
  crystalBoots: { en: 'Crystal Boots', zh: '水晶靴' },
  crystalShield: { en: 'Crystal Shield', zh: '水晶盾' },

  warlordHelm: { en: 'Warlord Helm', zh: '军阀头盔' },
  warlordPlate: { en: 'Warlord Plate', zh: '军阀板甲' },
  warlordBoots: { en: 'Warlord Boots', zh: '军阀战靴' },

  phantomMask: { en: 'Phantom Mask', zh: '幽灵面具' },
  phantomCloak: { en: 'Phantom Cloak', zh: '幽灵披风' },
  phantomBoots: { en: 'Phantom Boots', zh: '幽灵靴' },

  royalCrown: { en: 'Royal Crown', zh: '皇家王冠' },
  vampireFangs: { en: 'Vampire Fangs', zh: '吸血鬼獠牙' },
  titanHeart: { en: 'Titan Heart', zh: '泰坦之心' },
  natureGrasp: { en: 'Nature\'s Grasp', zh: '自然之握' },
  scholarRing: { en: 'Scholar Ring', zh: '学者指环' },
  berserkerRing: { en: 'Berserker Ring', zh: '狂战士指环' },
  guardianRing: { en: 'Guardian Ring', zh: '守护者指环' },
  merchantRing: { en: 'Merchant Ring', zh: '商人指环' },
  fisherRing: { en: 'Fisher Ring', zh: '渔夫指环' },

  craft_obsidian_pickaxe: { en: 'Craft Obsidian Pickaxe', zh: '制作黑曜石镐' },
  craft_obsidian_axe: { en: 'Craft Obsidian Axe', zh: '制作黑曜石斧' },
  craft_obsidian_scythe: { en: 'Craft Obsidian Scythe', zh: '制作黑曜石镰刀' },
  craft_obsidian_hammer: { en: 'Craft Obsidian Hammer', zh: '制作黑曜石锤' },
  craft_obsidian_rod: { en: 'Craft Obsidian Rod', zh: '制作黑曜石钓竿' },
  
  craft_obsidian_sword: { en: 'Craft Obsidian Sword', zh: '制作黑曜石剑' },
  craft_crystal_sword: { en: 'Craft Crystal Sword', zh: '制作水晶剑' },
  craft_elder_bow: { en: 'Craft Elder Bow', zh: '制作古树弓' },
  craft_phantom_blade: { en: 'Craft Phantom Blade', zh: '制作幽灵之刃' },
  craft_titan_maul: { en: 'Craft Titan Maul', zh: '制作泰坦战锤' },
  craft_warlord_axe: { en: 'Craft Warlord Axe', zh: '制作军阀巨斧' },

  craft_crystal_helm: { en: 'Craft Crystal Helm', zh: '制作水晶头盔' },
  craft_crystal_armor: { en: 'Craft Crystal Armor', zh: '制作水晶铠甲' },
  craft_crystal_boots: { en: 'Craft Crystal Boots', zh: '制作水晶靴' },
  craft_crystal_shield: { en: 'Craft Crystal Shield', zh: '制作水晶盾' },

  craft_warlord_helm: { en: 'Craft Warlord Helm', zh: '制作军阀头盔' },
  craft_warlord_plate: { en: 'Craft Warlord Plate', zh: '制作军阀板甲' },
  craft_warlord_boots: { en: 'Craft Warlord Boots', zh: '制作军阀战靴' },

  craft_phantom_mask: { en: 'Craft Phantom Mask', zh: '制作幽灵面具' },
  craft_phantom_cloak: { en: 'Craft Phantom Cloak', zh: '制作幽灵披风' },
  craft_phantom_boots: { en: 'Craft Phantom Boots', zh: '制作幽灵靴' },

  craft_royal_crown: { en: 'Craft Royal Crown', zh: '制作皇家王冠' },
  craft_vampire_fangs: { en: 'Craft Vampire Fangs', zh: '制作吸血鬼獠牙' },
  craft_titan_heart: { en: 'Craft Titan Heart', zh: '制作泰坦之心' },
  craft_nature_grasp: { en: 'Craft Nature\'s Grasp', zh: '制作自然之握' },
  craft_scholar_ring: { en: 'Craft Scholar Ring', zh: '制作学者指环' },
  craft_berserker_ring: { en: 'Craft Berserker Ring', zh: '制作狂战士指环' },
  craft_guardian_ring: { en: 'Craft Guardian Ring', zh: '制作守护者指环' },
  craft_merchant_ring: { en: 'Craft Merchant Ring', zh: '制作商人指环' },
  craft_fisher_ring: { en: 'Craft Fisher Ring', zh: '制作渔夫指环' },

  // New Action Names
  craft_slime_helmet: { en: 'Craft Slime Helmet', zh: '制作史莱姆头盔' },
  craft_slime_tunic: { en: 'Craft Slime Tunic', zh: '制作史莱姆上衣' },
  craft_slime_boots: { en: 'Craft Slime Boots', zh: '制作史莱姆靴子' },
  
  craft_goblin_dagger: { en: 'Craft Goblin Dagger', zh: '制作哥布林匕首' },
  craft_goblin_shield: { en: 'Craft Goblin Shield', zh: '制作哥布林盾牌' },
  craft_goblin_boots: { en: 'Craft Goblin Boots', zh: '制作哥布林靴子' },
  
  craft_wolf_helmet: { en: 'Craft Wolf Helmet', zh: '制作狼头盔' },
  craft_wolf_tunic: { en: 'Craft Wolf Tunic', zh: '制作狼皮衣' },
  craft_wolf_boots: { en: 'Craft Wolf Boots', zh: '制作狼皮靴' },
  
  craft_bone_tunic: { en: 'Craft Bone Armor', zh: '制作白骨护甲' },
  craft_bone_boots: { en: 'Craft Bone Boots', zh: '制作白骨战靴' },
  craft_bone_shield: { en: 'Craft Bone Shield', zh: '制作白骨盾牌' },
  craft_bone_sword: { en: 'Craft Bone Sword', zh: '制作白骨剑' },

  craft_bear_helmet: { en: 'Craft Bear Helmet', zh: '制作熊头盔' },
  craft_bear_boots: { en: 'Craft Bear Boots', zh: '制作熊皮靴' },
  craft_bear_gloves: { en: 'Craft Bear Gloves', zh: '制作熊皮手套' },

  craft_bat_mask: { en: 'Craft Bat Mask', zh: '制作蝙蝠面具' },
  craft_bat_cloak: { en: 'Craft Bat Cloak', zh: '制作蝙蝠披风' },
  craft_bat_boots: { en: 'Craft Bat Boots', zh: '制作蝙蝠靴' },

  craft_spider_hood: { en: 'Craft Spider Hood', zh: '制作蛛丝兜帽' },
  craft_spider_robe: { en: 'Craft Spider Robe', zh: '制作蛛丝长袍' },
  craft_spider_gloves: { en: 'Craft Spider Gloves', zh: '制作蛛丝手套' },

  craft_boar_helm: { en: 'Craft Boar Helm', zh: '制作野猪头盔' },
  craft_boar_armor: { en: 'Craft Boar Armor', zh: '制作野猪护甲' },
  craft_boar_boots: { en: 'Craft Boar Boots', zh: '制作野猪靴子' },

  craft_snake_helmet: { en: 'Craft Snake Helmet', zh: '制作蛇鳞头盔' },
  craft_snake_armor: { en: 'Craft Snake Armor', zh: '制作蛇鳞护甲' },
  craft_snake_boots: { en: 'Craft Snake Boots', zh: '制作蛇皮靴' },

  craft_crab_armor: { en: 'Craft Crab Armor', zh: '制作蟹壳护甲' },
  craft_crab_boots: { en: 'Craft Crab Boots', zh: '制作蟹壳靴' },
  craft_crab_shield: { en: 'Craft Crab Shield', zh: '制作蟹壳盾' },

  craft_living_helm: { en: 'Craft Living Helm', zh: '制作活体头盔' },
  craft_living_armor: { en: 'Craft Living Armor', zh: '制作活体护甲' },
  craft_living_boots: { en: 'Craft Living Boots', zh: '制作活体靴子' },

  craft_obsidian_helmet: { en: 'Craft Obsidian Helm', zh: '制作黑曜石盔' },
  craft_obsidian_armor: { en: 'Craft Obsidian Armor', zh: '制作黑曜石甲' },
  craft_obsidian_boots: { en: 'Craft Obsidian Boots', zh: '制作黑曜石靴' },

  craft_spectral_hood: { en: 'Craft Spectral Hood', zh: '制作幽灵兜帽' },
  craft_spectral_robes: { en: 'Craft Spectral Robes', zh: '制作幽灵长袍' },

  craft_feather_robes: { en: 'Craft Feather Robes', zh: '制作羽毛长袍' },
  craft_feather_boots: { en: 'Craft Feather Boots', zh: '制作羽毛靴' },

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
  sushi: { en: 'Sushi', zh: '寿司' },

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
  pineRod: { en: 'Pine Rod', zh: '松木钓竿' },

  maplePickaxe: { en: 'Maple Pickaxe', zh: '枫木镐' },
  mapleAxe: { en: 'Maple Axe', zh: '枫木斧' },
  mapleScythe: { en: 'Maple Scythe', zh: '枫木镰刀' },
  maplePan: { en: 'Maple Pan', zh: '枫木煎锅' },
  mapleRod: { en: 'Maple Rod', zh: '枫木钓竿' },

  oakPickaxe: { en: 'Oak Pickaxe', zh: '橡木镐' },
  oakAxe: { en: 'Oak Axe', zh: '橡木斧' },
  oakScythe: { en: 'Oak Scythe', zh: '橡木镰刀' },
  oakPan: { en: 'Oak Pan', zh: '橡木煎锅' },
  oakRod: { en: 'Oak Rod', zh: '橡木钓竿' },

  spiritPickaxe: { en: 'Spirit Pickaxe', zh: '灵木镐' },
  spiritAxe: { en: 'Spirit Axe', zh: '灵木斧' },
  spiritScythe: { en: 'Spirit Scythe', zh: '灵木镰刀' },
  spiritPan: { en: 'Spirit Pan', zh: '灵木煎锅' },
  spiritRod: { en: 'Spirit Rod', zh: '灵木钓竿' },

  elderPickaxe: { en: 'Elder Pickaxe', zh: '古树镐' },
  elderAxe: { en: 'Elder Axe', zh: '古树斧' },
  elderScythe: { en: 'Elder Scythe', zh: '古树镰刀' },
  elderPan: { en: 'Elder Pan', zh: '古树煎锅' },
  elderRod: { en: 'Elder Rod', zh: '古树钓竿' },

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
  
  woodenRod: { en: 'Wooden Rod', zh: '木钓竿' },
  copperRod: { en: 'Copper Rod', zh: '铜钓竿' },
  ironRod: { en: 'Iron Rod', zh: '铁钓竿' },
  silverRod: { en: 'Silver Rod', zh: '银钓竿' },
  goldRod: { en: 'Gold Rod', zh: '金钓竿' },
  magicRod: { en: 'Magic Rod', zh: '魔法钓竿' },

  scythe: { en: 'Farming Scythe', zh: '农用镰刀' },

  // Skill Names
  [SkillType.Smithing]: { en: 'Smithing', zh: '强化' },
  [SkillType.Construction]: { en: 'Construction', zh: '建造' },
  [SkillType.Gathering]: { en: 'Mining', zh: '采矿' },
  [SkillType.Woodcutting]: { en: 'Woodcutting', zh: '伐木' },
  [SkillType.Farming]: { en: 'Farming', zh: '农场' },
  [SkillType.Combat]: { en: 'Combat', zh: '战斗' },
  [SkillType.Crafting]: { en: 'Crafting', zh: '制作' },
  [SkillType.Cooking]: { en: 'Cooking', zh: '烹饪' },
  [SkillType.Fishing]: { en: 'Fishing', zh: '钓鱼' },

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
  craft_pine_rod: { en: 'Craft Pine Rod', zh: '制作松木钓竿' },

  craft_iron_pickaxe: { en: 'Craft Iron Pickaxe', zh: '制作铁镐' },
  craft_iron_axe: { en: 'Craft Iron Axe', zh: '制作铁斧' },
  craft_iron_scythe: { en: 'Craft Iron Scythe', zh: '制作铁镰刀' },
  craft_frying_pan: { en: 'Craft Frying Pan', zh: '制作平底锅' },

  craft_maple_pickaxe: { en: 'Craft Maple Pickaxe', zh: '制作枫木镐' },
  craft_maple_axe: { en: 'Craft Maple Axe', zh: '制作枫木斧' },
  craft_maple_scythe: { en: 'Craft Maple Scythe', zh: '制作枫木镰刀' },
  craft_maple_pan: { en: 'Craft Maple Pan', zh: '制作枫木煎锅' },
  craft_maple_rod: { en: 'Craft Maple Rod', zh: '制作枫木钓竿' },

  craft_silver_pickaxe: { en: 'Craft Silver Pickaxe', zh: '制作银镐' },
  craft_silver_axe: { en: 'Craft Silver Axe', zh: '制作银斧' },
  craft_silver_scythe: { en: 'Craft Silver Scythe', zh: '制作银镰刀' },
  craft_silver_pan: { en: 'Craft Silver Pan', zh: '制作银煎锅' },

  craft_oak_pickaxe: { en: 'Craft Oak Pickaxe', zh: '制作橡木镐' },
  craft_oak_axe: { en: 'Craft Oak Axe', zh: '制作橡木斧' },
  craft_oak_scythe: { en: 'Craft Oak Scythe', zh: '制作橡木镰刀' },
  craft_oak_pan: { en: 'Craft Oak Pan', zh: '制作橡木煎锅' },
  craft_oak_rod: { en: 'Craft Oak Rod', zh: '制作橡木钓竿' },

  craft_gold_pickaxe: { en: 'Craft Gold Pickaxe', zh: '制作金镐' },
  craft_gold_axe: { en: 'Craft Gold Axe', zh: '制作金斧' },
  craft_gold_scythe: { en: 'Craft Gold Scythe', zh: '制作金镰刀' },
  craft_chef_knife: { en: 'Craft Chef Knife', zh: '制作主厨刀' },

  craft_spirit_pickaxe: { en: 'Craft Spirit Pickaxe', zh: '制作灵木镐' },
  craft_spirit_axe: { en: 'Craft Spirit Axe', zh: '制作灵木斧' },
  craft_spirit_scythe: { en: 'Craft Spirit Scythe', zh: '制作灵木镰刀' },
  craft_spirit_pan: { en: 'Craft Spirit Pan', zh: '制作灵木煎锅' },
  craft_spirit_rod: { en: 'Craft Spirit Rod', zh: '制作灵木钓竿' },
  
  craft_steel_pickaxe: { en: 'Craft Steel Pickaxe', zh: '制作钢镐' },
  craft_steel_axe: { en: 'Craft Steel Axe', zh: '制作钢斧' },
  craft_steel_scythe: { en: 'Craft Steel Scythe', zh: '制作钢镰刀' },
  craft_steel_pan: { en: 'Craft Steel Pan', zh: '制作钢煎锅' },

  craft_elder_pickaxe: { en: 'Craft Elder Pickaxe', zh: '制作古树镐' },
  craft_elder_axe: { en: 'Craft Elder Axe', zh: '制作古树斧' },
  craft_elder_scythe: { en: 'Craft Elder Scythe', zh: '制作古树镰刀' },
  craft_elder_pan: { en: 'Craft Elder Pan', zh: '制作古树煎锅' },
  craft_elder_rod: { en: 'Craft Elder Rod', zh: '制作古树钓竿' },
  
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
  desc_maplePlank: { en: 'Processed maple wood.', zh: '加工过的枫木。' },
  desc_oakPlank: { en: 'Processed oak wood.', zh: '加工过的橡木。' },
  desc_spiritPlank: { en: 'Processed spirit wood.', zh: '加工过的灵木。' },
  desc_elderPlank: { en: 'Processed elder wood.', zh: '加工过的古树木。' },
};
