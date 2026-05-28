
import { Achievement, SkillType } from '../types';
import { ENEMIES } from './gameData';

const SKILLS = Object.values(SkillType);
const SKILL_MILESTONES = [10, 20, 30, 40, 50, 60];

export const ACHIEVEMENTS: Achievement[] = [];

// 1. Skill Achievements (9 skills * 6 milestones = 54 achievements)
SKILLS.forEach(skill => {
  SKILL_MILESTONES.forEach(level => {
    ACHIEVEMENTS.push({
      id: `ach_skill_${skill}_${level}`,
      category: 'skill',
      icon: 'Award', // Generic icon, UI can map skill specific ones
      reward: { gems: 5 + (level / 10) * 5 }, // 10, 15, 20... gems
      condition: (state) => state.skills[skill].level >= level,
      getProgress: (state) => ({ current: state.skills[skill].level, max: level })
    });
  });
});

// 2. Wealth Achievements (5)
const WEALTH_MILESTONES = [1000, 10000, 100000, 1000000, 10000000];
WEALTH_MILESTONES.forEach((amt, idx) => {
  ACHIEVEMENTS.push({
    id: `ach_wealth_${idx}`,
    category: 'wealth',
    icon: 'Coins',
    reward: { gems: 10 * (idx + 1) },
    condition: (state) => state.statistics.totalGoldEarned >= amt,
    getProgress: (state) => ({ current: state.statistics.totalGoldEarned, max: amt })
  });
});

// 3. Slayer Achievements (Total Kills) (5)
const KILL_MILESTONES = [50, 250, 1000, 5000, 10000];
KILL_MILESTONES.forEach((count, idx) => {
  ACHIEVEMENTS.push({
    id: `ach_slayer_${idx}`,
    category: 'combat',
    icon: 'Skull',
    reward: { gems: 10 + idx * 10 },
    condition: (state) => state.statistics.enemiesKilled >= count,
    getProgress: (state) => ({ current: state.statistics.enemiesKilled, max: count })
  });
});

// 4. Hunter Achievements (Specific Kills)
// Pick 10 common enemies, 2 tiers each (10, 50) = 20 achievements
const TARGET_ENEMIES = ['slime', 'goblin', 'wolf', 'boar', 'skeleton', 'bear', 'orc', 'golem', 'ghost', 'obsidianGolem'];
TARGET_ENEMIES.forEach(enemyId => {
  [10, 50, 100].forEach((count, idx) => {
     // Only add Tier 3 for some to not flood too much, keep it reachable
     if (idx === 2 && enemyId !== 'slime' && enemyId !== 'goblin') return;

     ACHIEVEMENTS.push({
       id: `ach_hunter_${enemyId}_${count}`,
       category: 'combat',
       icon: 'Crosshair',
       reward: { gems: 5 * (idx + 1) },
       condition: (state) => (state.statistics.enemyKills[enemyId] || 0) >= count,
       getProgress: (state) => ({ current: state.statistics.enemyKills[enemyId] || 0, max: count })
     });
  });
});

// 5. Production Achievements (Crafting/Gathering) (5)
const CRAFT_MILESTONES = [50, 200, 1000, 5000];
CRAFT_MILESTONES.forEach((count, idx) => {
    ACHIEVEMENTS.push({
        id: `ach_crafter_${idx}`,
        category: 'production',
        icon: 'Hammer',
        reward: { gems: 10 + idx * 5 },
        condition: (state) => state.statistics.itemsCrafted >= count,
        getProgress: (state) => ({ current: state.statistics.itemsCrafted, max: count })
    });
});

const GATHER_MILESTONES = [100, 500, 2000, 10000];
GATHER_MILESTONES.forEach((count, idx) => {
    ACHIEVEMENTS.push({
        id: `ach_gatherer_${idx}`,
        category: 'production',
        icon: 'Pickaxe',
        reward: { gems: 10 + idx * 5 },
        condition: (state) => state.statistics.itemsGathered >= count,
        getProgress: (state) => ({ current: state.statistics.itemsGathered, max: count })
    });
});

// 6. Enhancement (3)
const ENHANCE_LEVELS = [5, 10, 15];
ENHANCE_LEVELS.forEach(lvl => {
    ACHIEVEMENTS.push({
        id: `ach_enhance_${lvl}`,
        category: 'production',
        icon: 'Sparkles',
        reward: { gems: 20 + lvl * 2 },
        condition: (state) => state.statistics.maxEnhanceLevel >= lvl,
        getProgress: (state) => ({ current: state.statistics.maxEnhanceLevel, max: lvl })
    });
});

// 7. Playtime (3)
const TIME_MILESTONES = [3600, 36000, 86400]; // 1h, 10h, 24h
TIME_MILESTONES.forEach((sec, idx) => {
    ACHIEVEMENTS.push({
        id: `ach_time_${idx}`,
        category: 'general',
        icon: 'Clock',
        reward: { gems: 50 },
        condition: (state) => state.statistics.totalPlaytime >= sec,
        getProgress: (state) => ({ current: state.statistics.totalPlaytime, max: sec })
    });
});

// 8. Collector (Gem Hoarding) (3)
const GEM_MILESTONES = [50, 200, 1000];
GEM_MILESTONES.forEach((amt, idx) => {
    ACHIEVEMENTS.push({
        id: `ach_collector_${idx}`,
        category: 'wealth',
        icon: 'Gem',
        reward: { gold: 1000 * (idx + 1) }, // Give gold for gem achievements
        condition: (state) => state.wallet.gems >= amt,
        getProgress: (state) => ({ current: state.wallet.gems, max: amt })
    });
});

