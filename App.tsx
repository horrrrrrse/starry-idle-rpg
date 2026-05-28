
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GameState, Language, SkillType, EquipmentSlot, ItemType, ItemStats, CombatBuff } from './types';
import { INITIAL_STATE, ACTIONS, ITEMS, ENEMIES, BASE_PLAYER_HP, BASE_PLAYER_ATK_INTERVAL, COMBAT_UPGRADES, BUILDINGS, ACHIEVEMENTS, getEnhanceCost, getXpForLevel, calculateStats, getEnhanceSuccessRate } from './constants';
import { TRANSLATIONS } from './data/translations';
import Sidebar from './components/Sidebar';
import ActionArea from './components/ActionArea';
import Inventory from './components/Inventory';
import OfflineModal from './components/OfflineModal';
import Icon from './components/Icon';

const TICK_RATE = 100; // 100ms game loop

// Helper for translations moved outside component to avoid closure/initialization issues
const t = (key: string, lang: Language, params: Record<string, string | number> = {}) => {
  let tmpl = TRANSLATIONS[key]?.[lang] || key;
  Object.entries(params).forEach(([k, v]) => {
     tmpl = tmpl.replace(`{${k}}`, String(v));
  });
  return tmpl;
};

// Pseudo-random generator for deterministic "randomness" based on action start time
const seededRandom = (seed: number) => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
};

const App: React.FC = () => {
  // --- State ---
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [language, setLanguage] = useState<Language>('zh');
  const [selectedSkill, setSelectedSkill] = useState<SkillType | null>(SkillType.Farming);
  const [viewMode, setViewMode] = useState<'production' | 'combat'>('production');
  const [mobileTab, setMobileTab] = useState<'skills' | 'game' | 'inventory'>('game');
  const [offlineGains, setOfflineGains] = useState<any>(null);
  const [isCodeModalOpen, setIsCodeModalOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: string, message: string, sub: string, icon: string, color: string }[]>([]);
  
  const stateRef = useRef(gameState);
  const langRef = useRef(language);
  const actionProgressRef = useRef<number>(0);
  const regenAccumulatorRef = useRef<number>(0); // For handling sub-1 HP regen per tick
  const lastTickTimeRef = useRef<number>(Date.now());

  useEffect(() => {
    langRef.current = language;
  }, [language]);

  // --- Persistence ---
  useEffect(() => {
    const saved = localStorage.getItem('starry_rpg_save');
    if (saved) {
      try {
        const parsed: GameState = JSON.parse(saved);
        
        // Migration: Add new fields if missing
        if (!parsed.equippedItems) parsed.equippedItems = {};
        if (!parsed.inventory) parsed.inventory = [];
        if (!parsed.itemLevels) parsed.itemLevels = {}; 
        if (!parsed.combat) parsed.combat = INITIAL_STATE.combat;
        if (parsed.combat.isResting === undefined) parsed.combat.isResting = false; 
        if (parsed.combat.lastFoodTime === undefined) parsed.combat.lastFoodTime = 0; 
        if (parsed.combat.buffs === undefined) parsed.combat.buffs = []; 
        if (parsed.selectedFoodId === undefined) parsed.selectedFoodId = null; 
        if (parsed.selectedBaitId === undefined) parsed.selectedBaitId = null; 

        if (!parsed.combatUpgrades) parsed.combatUpgrades = [];
        // Force core to be unlocked if valid
        if (!parsed.combatUpgrades.includes('core')) parsed.combatUpgrades.push('core');

        if (!parsed.activeActionStartTime) parsed.activeActionStartTime = 0;
        if (parsed.actionProgress === undefined) parsed.actionProgress = 0; 
        if (!parsed.wallet) parsed.wallet = { gold: 0, gems: 0 };
        if (!parsed.skills) parsed.skills = INITIAL_STATE.skills;
        if (!parsed.buildings) parsed.buildings = INITIAL_STATE.buildings; 
        if (!parsed.cheats) parsed.cheats = { speedBoost: false };
        
        // New Statistics & Achievements migration
        if (!parsed.statistics) parsed.statistics = INITIAL_STATE.statistics;
        if (!parsed.unlockedAchievements) parsed.unlockedAchievements = [];

        // Ensure all skills exist (Migrate for new skills like Smithing/Construction)
        Object.values(SkillType).forEach(skill => {
            if (!parsed.skills[skill]) {
                parsed.skills[skill] = { level: 1, xp: 0, maxXp: 100 };
            }
        });
        
        // Ensure combat points
        if(parsed.skills[SkillType.Combat] && parsed.skills[SkillType.Combat].points === undefined) {
            parsed.skills[SkillType.Combat].points = 0;
        }

        // Reset combat state on load to avoid bugs
        parsed.combat.isActive = false;
        parsed.combat.isResting = false;
        parsed.combat.log = [];
        parsed.combat.buffs = [];
        parsed.combat.playerAction = 0;
        parsed.combat.enemyAction = 0;
        
        setGameState(parsed);
        stateRef.current = parsed;
        
        actionProgressRef.current = 0; 

      } catch (e) {
        console.error("Save load failed", e);
      }
    } else {
        // Init with core unlocked
        setGameState(prev => ({
            ...prev,
            combatUpgrades: ['core']
        }));
    }
  }, []);

  useEffect(() => {
    stateRef.current = gameState;
  }, [gameState]);

  const getPlayerStats = useMemo(() => calculateStats(gameState), [gameState.equippedItems, gameState.combatUpgrades, gameState.itemLevels, gameState.buildings, gameState.cheats]);

  const showToast = (message: string, sub: string, icon: string, color: string) => {
      const id = Date.now().toString();
      setToasts(prev => [...prev, { id, message, sub, icon, color }]);
      setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== id));
      }, 4000);
  };

  // Achievement Check Logic
  const checkAchievements = (currentState: GameState, nextStats: any, nextWallet: any) => {
      const tempState = { ...currentState, statistics: nextStats, wallet: nextWallet }; // Approximation for checking
      const unlockedSet = new Set(currentState.unlockedAchievements);
      const newUnlocks: string[] = [];
      let gemsReward = 0;
      let goldReward = 0;

      ACHIEVEMENTS.forEach(ach => {
          if (!unlockedSet.has(ach.id)) {
              if (ach.condition(tempState)) {
                  newUnlocks.push(ach.id);
                  if (ach.reward.gems) gemsReward += ach.reward.gems;
                  if (ach.reward.gold) goldReward += ach.reward.gold;
                  
                  // Trigger Toast
                  showToast(t('ach_unlocked', langRef.current), ach.id, ach.icon, 'bg-yellow-500');
              }
          }
      });

      return { newUnlocks, gemsReward, goldReward };
  };


  // Helper to generate a dynamic action object for Smithing/Construction/Fishing
  const getDynamicAction = (actionId: string, state: GameState): { interval: number, xpReward: number } | null => {
      // Construction Action: construct_{buildingId}
      if (actionId.startsWith('construct_')) {
          const buildingId = actionId.replace('construct_', '');
          const building = BUILDINGS.find(b => b.id === buildingId);
          if (!building) return null;
          
          const level = state.buildings[buildingId] || 0;
          // Time Formula: 60s base * 1.6^Level
          const baseInterval = 60000 * Math.pow(1.6, level);
          
          // XP Reward
          const cost = building.getCost(level);
          const totalResources = cost.reduce((acc, curr) => acc + curr.count, 0);
          const xpReward = totalResources * 2; 

          return { interval: baseInterval, xpReward };
      }
      
      // Enhancement Action: enhance_{itemId}
      if (actionId.startsWith('enhance_')) {
          const itemId = actionId.replace('enhance_', '');
          const item = ITEMS[itemId];
          if (!item) return null;
          
          const baseInterval = 5000 + (item.value * 10);
          
          const currentLevel = (state.itemLevels && state.itemLevels[itemId]) || 0;
          const cost = getEnhanceCost(item, currentLevel);
          const xpReward = Math.floor(cost.gold / 20) + 5;

          return { interval: baseInterval, xpReward };
      }

      // Fishing Action
      if (actionId === 'fishing') {
          // Fishing time varies from 5s to 60s (pseudo-random per cast)
          // We use activeActionStartTime as seed to keep it consistent for the duration of the cast
          const seed = state.activeActionStartTime;
          const rand = seededRandom(seed);
          // 5000ms + (0 to 55000ms)
          const interval = 5000 + (rand * 55000);
          
          // XP Reward scales slightly with duration
          const xpReward = 10 + Math.floor(interval / 1000);
          return { interval, xpReward };
      }

      return null;
  };

  // --- Game Loop ---
  useEffect(() => {
    // Reset timer on mount
    lastTickTimeRef.current = Date.now();

    const tick = setInterval(() => {
      let currentState = stateRef.current;
      const currentLang = langRef.current;
      const now = Date.now();
      const delta = now - lastTickTimeRef.current;
      lastTickTimeRef.current = now;
      
      // Auto-save
      if (now - currentState.lastSaveTime > 10000) {
        const savedState = { ...currentState, lastSaveTime: now };
        localStorage.setItem('starry_rpg_save', JSON.stringify(savedState));
        setGameState(prev => ({ ...prev, lastSaveTime: now }));
      }

      // Track Playtime
      let nextStatistics = { ...currentState.statistics };
      nextStatistics.totalPlaytime += (delta / 1000);

      // --- Combat Logic ---
      if (currentState.combat.isActive && currentState.combat.enemyId) {
          const stats = calculateStats(currentState);
          
          if (currentState.combat.isResting) {
               // Resting Logic
               let baseRegen = 2; // Base resting speed
               if (stats.healBonus) baseRegen *= (1 + stats.healBonus / 100);
               const totalRegen = baseRegen + (stats.hpRegen || 0);

               // Use delta for accurate regen over time
               const regenAmt = totalRegen * (delta / 1000);
               let newHp = currentState.combat.currentPlayerHp + regenAmt;
               const maxHp = stats.hp || BASE_PLAYER_HP;

               let isResting = true;
               if (newHp >= maxHp) {
                   newHp = maxHp;
                   isResting = false; 
               }

               setGameState(prev => ({
                   ...prev,
                   combat: {
                       ...prev.combat,
                       currentPlayerHp: newHp,
                       maxPlayerHp: maxHp,
                       isResting: isResting,
                       playerAction: isResting ? prev.combat.playerAction : 0,
                       enemyAction: isResting ? prev.combat.enemyAction : 0,
                       buffs: [] // Clear buffs when resting
                   },
                   statistics: nextStatistics
               }));
               return; 
          }

          const enemyDef = ENEMIES.find(e => e.id === currentState.combat.enemyId);
          
          if (enemyDef) {
             // Calculate Player Attack Speed (including buffs)
             let buffAtkSpd = 0;
             const activeBuffs = (currentState.combat.buffs || []).filter(b => b.expiresAt > now);
             activeBuffs.forEach(b => {
                if (b.type === 'atkSpd') buffAtkSpd += b.value;
             });

             const finalAtkSpd = (stats.atkSpd || 0) + buffAtkSpd;
             const playerInterval = BASE_PLAYER_ATK_INTERVAL / (1 + finalAtkSpd / 100);
             const enemyInterval = enemyDef.atkInterval;
             
             // Use delta for combat progress
             const playerInc = (delta / playerInterval) * 100;
             const enemyInc = (delta / enemyInterval) * 100;
             
             let newPlayerAction = (currentState.combat.playerAction || 0) + playerInc;
             let newEnemyAction = (currentState.combat.enemyAction || 0) + enemyInc;
             
             let nextCombatState = { ...currentState.combat, buffs: activeBuffs };
             let nextInventory = [...currentState.inventory];
             let nextSkills = { ...currentState.skills };
             let nextWallet = { ...currentState.wallet };
             let nextLog = [...currentState.combat.log];
             let battleEnded = false;

             if ((stats.hpRegen || 0) > 0) {
                 regenAccumulatorRef.current += ((stats.hpRegen || 0) * (delta / 1000));
                 if (regenAccumulatorRef.current >= 1 && nextCombatState.currentPlayerHp < (stats.hp || 1)) {
                     const healAmount = Math.floor(regenAccumulatorRef.current);
                     regenAccumulatorRef.current -= healAmount;
                     nextCombatState.currentPlayerHp = Math.min((stats.hp || 1), nextCombatState.currentPlayerHp + healAmount);
                 }
             }

             // -- Player Attack --
             if (newPlayerAction >= 100) {
                 newPlayerAction -= 100;
                 
                 // Apply Defense Penetration & Armor Pierce (Special)
                 let effectiveDef = enemyDef.def;
                 if (stats.ignoreDefPercent && stats.ignoreDefPercent > 0) {
                     effectiveDef = effectiveDef * (1 - (stats.ignoreDefPercent / 100));
                 }
                 // Apply flat pen
                 const targetDef = Math.max(0, effectiveDef - (stats.defPen || 0));
                 
                 let dmg = Math.max(1, (stats.atk || 0) - targetDef);
                 let isCrit = false;
                 if (Math.random() * 100 < (stats.critChance || 0)) {
                    isCrit = true;
                    const critMult = 1.5 + ((stats.critDmg || 0) / 100);
                    dmg = Math.floor(dmg * critMult);
                    
                    // Special: Frenzy Buff
                    if (stats.critSpdBuff) {
                        nextCombatState.buffs.push({
                            id: Date.now().toString() + Math.random(),
                            type: 'atkSpd',
                            value: 10,
                            expiresAt: now + 5000 // 5 seconds
                        });
                    }
                 }
                 nextCombatState.currentEnemyHp -= dmg;
                 
                 if (isCrit) {
                    nextLog.push(t('log_crit', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey, dmg }));
                 } else {
                    nextLog.push(t('log_hit', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey, dmg }));
                 }

                 // Special: Percentage Lifesteal (Vampirism)
                 if (stats.lifestealPercent && stats.lifestealPercent > 0) {
                     const heal = Math.floor(dmg * (stats.lifestealPercent / 100));
                     if (heal > 0) {
                         nextCombatState.currentPlayerHp = Math.min((stats.hp || 1), nextCombatState.currentPlayerHp + heal);
                     }
                 }
                 
                 // Flat Lifesteal
                 if ((stats.lifesteal || 0) > 0) {
                    const heal = stats.lifesteal!;
                    nextCombatState.currentPlayerHp = Math.min((stats.hp || 1), nextCombatState.currentPlayerHp + heal);
                 }
                 
                 if (nextCombatState.currentEnemyHp <= 0) {
                     nextCombatState.currentEnemyHp = 0;
                     battleEnded = true;
                     
                     // Update Statistics
                     nextStatistics.enemiesKilled++;
                     nextStatistics.enemyKills[enemyDef.id] = (nextStatistics.enemyKills[enemyDef.id] || 0) + 1;

                     const totalXpReward = enemyDef.xpReward; 
                     nextLog.push(t('log_victory', currentLang, { xp: totalXpReward }));
                     
                     // HP Per Kill
                     if ((stats.hpPerKill || 0) > 0) {
                        nextCombatState.currentPlayerHp = Math.min((stats.hp || 1), nextCombatState.currentPlayerHp + stats.hpPerKill!);
                     }
                     
                     // Gem Chance
                     if (stats.gemChance && Math.random() < stats.gemChance) {
                         nextWallet.gems += 1;
                         nextLog.push(t('log_found_item', currentLang, { amount: 1, item: 'Gem' }));
                     }

                     enemyDef.lootTable.forEach(loot => {
                         // Apply Drop Rate
                         const dropRateBonus = (stats.dropRate || 0) / 100;
                         const chance = loot.chance * (1 + (stats.luck || 0) + dropRateBonus);
                         
                         if(Math.random() <= chance) {
                            const baseMin = loot.amount[0];
                            const baseMax = loot.amount[1];
                            const multiplier = 1 + (stats.greed || 0);
                            const amt = Math.floor((Math.random() * (baseMax - baseMin + 1) + baseMin) * multiplier);
                            
                            if (amt > 0) {
                                if(loot.itemId === 'gold') {
                                   // Gold Bonus
                                   const goldBonusMult = 1 + (stats.goldBonus || 0) / 100;
                                   const finalGold = Math.floor(amt * goldBonusMult);
                                   nextWallet.gold += finalGold;
                                   nextStatistics.totalGoldEarned += finalGold;
                                   nextLog.push(t('log_found_gold', currentLang, { amount: finalGold }));
                                } else {
                                   const existing = nextInventory.find(i => i.itemId === loot.itemId);
                                   if(existing) existing.count += amt;
                                   else nextInventory.push({ itemId: loot.itemId, count: amt });
                                   nextLog.push(t('log_found_item', currentLang, { amount: amt, item: TRANSLATIONS[loot.itemId]?.[currentLang] || loot.itemId }));
                                }
                            }
                         }
                     });
                     
                    const cSkill = nextSkills[SkillType.Combat];
                    let cXp = cSkill.xp + totalXpReward;
                    let cLvl = cSkill.level;
                    let cMax = cSkill.maxXp;
                    let cPoints = cSkill.points || 0;

                    while(cXp >= cMax) {
                       cXp -= cMax;
                       cLvl++;
                       cPoints++;
                       cMax = getXpForLevel(cLvl);
                       nextLog.push(t('log_levelup', currentLang));
                    }
                    nextSkills[SkillType.Combat] = { xp: cXp, level: cLvl, maxXp: cMax, points: cPoints };
                    
                    nextCombatState.currentEnemyHp = enemyDef.hp;
                    nextLog.push(t('log_new_enemy', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey }));
                    newPlayerAction = 0; 
                    newEnemyAction = 0;
                    // Keep buffs on kill? Yes.
                 }
             }

             // -- Enemy Attack --
             if (!battleEnded && newEnemyAction >= 100) {
                 newEnemyAction -= 100;
                 
                 // Dodge Check
                 const dodgeChance = stats.dodge || 0;
                 if (Math.random() * 100 < dodgeChance) {
                     nextLog.push(t('log_dodge', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey }));
                     
                     // Heal on Dodge (Special)
                     if (stats.healOnDodge && stats.healOnDodge > 0) {
                         const heal = stats.healOnDodge;
                         nextCombatState.currentPlayerHp = Math.min((stats.hp || 1), nextCombatState.currentPlayerHp + heal);
                     }

                 } else {
                     let dmg = Math.max(0, enemyDef.atk - (stats.def || 0));
                     
                     // Block Check
                     const blockChance = stats.block || 0;
                     if (Math.random() * 100 < blockChance) {
                         dmg = Math.floor(dmg / 2); // 50% reduction on block
                         nextLog.push(t('log_block', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey, dmg: dmg }));
                     } else {
                         nextLog.push(t('log_enemy_hit', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey, dmg }));
                     }

                     nextCombatState.currentPlayerHp -= dmg;
                     
                     // Reflect Logic (Special + Thorns)
                     let reflectDmg = (stats.thorns || 0);
                     if (stats.reflectPercent && stats.reflectPercent > 0) {
                        reflectDmg += Math.floor(dmg * (stats.reflectPercent / 100));
                     }

                     if (reflectDmg > 0) {
                         nextCombatState.currentEnemyHp -= reflectDmg;
                         nextLog.push(t('log_thorns', currentLang, { name: TRANSLATIONS[enemyDef.nameKey]?.[currentLang] || enemyDef.nameKey, dmg: reflectDmg }));
                         if (nextCombatState.currentEnemyHp <= 0) {
                             nextCombatState.currentEnemyHp = 0;
                             // We don't handle thorns kill logic fully here for simplicity, prevent immediate death loop
                             nextCombatState.currentEnemyHp = 1;
                         }
                     }

                     const maxHp = stats.hp || 1;
                     const timeSinceFood = now - (nextCombatState.lastFoodTime || 0);

                     if (nextCombatState.currentPlayerHp < maxHp * 0.5 && timeSinceFood >= 5000) {
                         if (currentState.selectedFoodId) {
                             const foodIdx = nextInventory.findIndex(i => i.itemId === currentState.selectedFoodId);
                             if (foodIdx > -1) {
                                 const foodItem = nextInventory[foodIdx];
                                 const foodDef = ITEMS[foodItem.itemId];
                                 let healAmt = foodDef.stats?.hp || 0;
                                 
                                 if (healAmt > 0) {
                                     // Heal Bonus
                                     if (stats.healBonus) healAmt = Math.floor(healAmt * (1 + stats.healBonus / 100));

                                     nextCombatState.currentPlayerHp = Math.min(maxHp, nextCombatState.currentPlayerHp + healAmt);
                                     nextInventory[foodIdx].count--;
                                     if(nextInventory[foodIdx].count <= 0) nextInventory.splice(foodIdx, 1);
                                     
                                     nextCombatState.lastFoodTime = now; 
                                     nextLog.push(t('log_heal', currentLang, { item: TRANSLATIONS[foodDef.id]?.[currentLang] || foodDef.id, amount: healAmt }));
                                 }
                             }
                         }
                     }

                     if (nextCombatState.currentPlayerHp <= 0) {
                         nextCombatState.currentPlayerHp = 0;
                         nextCombatState.isResting = true; 
                         nextLog.push(t('log_defeat_msg', currentLang));
                         newPlayerAction = 0;
                         newEnemyAction = 0;
                         nextCombatState.buffs = []; // Clear buffs
                     }
                 }
             }
             
             if(nextLog.length > 20) nextLog = nextLog.slice(nextLog.length - 20);

             // Achievement Check
             const achResult = checkAchievements(currentState, nextStatistics, nextWallet);
             const finalUnlocked = [...currentState.unlockedAchievements, ...achResult.newUnlocks];
             nextWallet.gems += achResult.gemsReward;
             nextWallet.gold += achResult.goldReward;
             nextStatistics.totalGoldEarned += achResult.goldReward;

             setGameState(prev => ({
                 ...prev,
                 combat: {
                     ...nextCombatState,
                     playerAction: newPlayerAction,
                     enemyAction: newEnemyAction,
                     log: nextLog,
                     maxPlayerHp: stats.hp || BASE_PLAYER_HP
                 },
                 inventory: nextInventory,
                 skills: nextSkills,
                 wallet: nextWallet,
                 statistics: nextStatistics,
                 unlockedAchievements: finalUnlocked
             }));
             return; 
          }
      } 
      else if (!currentState.combat.isActive) {
           const stats = calculateStats(currentState);
           const maxHp = stats.hp || BASE_PLAYER_HP;
           if (currentState.combat.currentPlayerHp < maxHp) {
                const regenAmount = 5 + (stats.hpRegen || 0);
                setGameState(prev => ({
                    ...prev,
                    combat: { ...prev.combat, maxPlayerHp: maxHp, currentPlayerHp: Math.min(maxHp, prev.combat.currentPlayerHp + regenAmount) },
                    statistics: nextStatistics
                }));
           } else {
               setGameState(prev => ({ ...prev, statistics: nextStatistics }));
           }
      }

      // --- Production Logic ---
      if (currentState.combat.isActive) {
        if (actionProgressRef.current !== 0) actionProgressRef.current = 0;
        if (currentState.actionProgress !== 0) {
            setGameState(prev => ({ ...prev, actionProgress: 0 }));
        }
        return;
      }

      if (!currentState.activeAction) {
        if (actionProgressRef.current !== 0) actionProgressRef.current = 0;
        if (currentState.actionProgress !== 0) {
            setGameState(prev => ({ ...prev, actionProgress: 0 }));
        }
        return;
      }

      const staticAction = ACTIONS.find(a => a.id === currentState.activeAction);
      
      let currentSkillLevel = 1;
      let effectiveInterval = 0;
      let skillType = SkillType.Gathering; 
      let xpReward = 0;

      const stats = calculateStats(currentState);
      let speedRating = stats.speed || 0;
      let specificEfficiency = 0;

      let dynamicAction = null;

      if (staticAction) {
          skillType = staticAction.skill;
          currentSkillLevel = currentState.skills[skillType].level;
          xpReward = staticAction.xpReward;

          if (staticAction.inputs) {
            const canAfford = staticAction.inputs.every(input => {
               const item = currentState.inventory.find(i => i.itemId === input.itemId);
               return item && item.count >= input.count;
            });
            if (!canAfford) {
              setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
              actionProgressRef.current = 0;
              return;
            }
          }
          
          if (skillType === SkillType.Gathering) specificEfficiency = stats.miningSpeed || 0;
          else if (skillType === SkillType.Woodcutting) specificEfficiency = stats.woodSpeed || 0;
          else if (skillType === SkillType.Farming) specificEfficiency = stats.farmSpeed || 0;
          else if (skillType === SkillType.Cooking) specificEfficiency = stats.cookingSpeed || 0;
          else if (skillType === SkillType.Construction) specificEfficiency = stats.constructSpeed || 0;
          else if (skillType === SkillType.Crafting) specificEfficiency = stats.craftSpeed || 0;
          else if (skillType === SkillType.Smithing) specificEfficiency = stats.smithingSpeed || 0;

          // (Level - 1)%
          const levelBonus = Math.max(0, currentSkillLevel - 1) * 0.01;
          // Global efficiency from upgrades/buildings
          const globalEfficiency = (stats.prodEfficiency || 0) / 100;
          const specificEfficiencyBonus = specificEfficiency / 100;
          
          effectiveInterval = staticAction.interval / (1 + levelBonus + (speedRating / 100) + globalEfficiency + specificEfficiencyBonus);

      } else {
          dynamicAction = getDynamicAction(currentState.activeAction, currentState);
          if (dynamicAction) {
             if (currentState.activeAction.startsWith('construct_')) {
                 skillType = SkillType.Construction;
                 specificEfficiency = stats.constructSpeed || 0;
             } else if (currentState.activeAction.startsWith('enhance_')) {
                 skillType = SkillType.Smithing;
                 specificEfficiency = stats.smithingSpeed || 0;
             } else if (currentState.activeAction === 'fishing') {
                 skillType = SkillType.Fishing;
                 specificEfficiency = stats.fishingSpeed || 0;
             }

             currentSkillLevel = currentState.skills[skillType].level;
             xpReward = dynamicAction.xpReward;
             
             // (Level - 1)%
             let levelBonus = Math.max(0, currentSkillLevel - 1) * 0.01;
             const globalEfficiency = (stats.prodEfficiency || 0) / 100;
             const specificEfficiencyBonus = specificEfficiency / 100;

             effectiveInterval = dynamicAction.interval / (1 + levelBonus + (speedRating / 100) + globalEfficiency + specificEfficiencyBonus);
          } else {
             setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
             actionProgressRef.current = 0;
             return;
          }
      }

      // Accumulate progress using delta time
      actionProgressRef.current += delta;
      
      const progressPercent = Math.min(100, (actionProgressRef.current / effectiveInterval) * 100);

      if (actionProgressRef.current >= effectiveInterval) {
          // Keep overflow for next cycle, unless it's a one-off logic or invalid state
          actionProgressRef.current -= effectiveInterval;
          
          if(actionProgressRef.current > effectiveInterval) {
              actionProgressRef.current = 0; // Prevent runaway catch-up for now to be safe
          }

          let nextSkills = { ...currentState.skills };
          let nextInventory = [...currentState.inventory];
          let nextWallet = { ...currentState.wallet };
          let nextBuildings = { ...currentState.buildings };
          let nextItemLevels = { ...currentState.itemLevels };

          // Consumption
          if (staticAction && staticAction.inputs) {
             let hasMats = true;
             for (const input of staticAction.inputs) {
                 const item = nextInventory.find(i => i.itemId === input.itemId);
                 const saveChance = stats.resourceSave || 0;
                 if (Math.random() * 100 < saveChance) {
                     // Saved
                 } else {
                     if (!item || item.count < input.count) {
                         hasMats = false;
                         break;
                     }
                 }
             }
             
             if (hasMats) {
                 staticAction.inputs.forEach(input => {
                     const itemIdx = nextInventory.findIndex(i => i.itemId === input.itemId);
                     if (itemIdx > -1) {
                         const saveChance = stats.resourceSave || 0;
                         if (Math.random() * 100 >= saveChance) {
                             nextInventory[itemIdx].count -= input.count;
                             if(nextInventory[itemIdx].count <= 0) nextInventory.splice(itemIdx, 1);
                         }
                     }
                 });
             } else {
                 setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
                 actionProgressRef.current = 0;
                 return;
             }
          } else if (currentState.activeAction?.startsWith('construct_')) {
              const buildingId = currentState.activeAction.replace('construct_', '');
              const building = BUILDINGS.find(b => b.id === buildingId);
              if (building) {
                  const lvl = nextBuildings[buildingId] || 0;
                  const cost = building.getCost(lvl);
                  
                  let hasMats = true;
                   for (const c of cost) {
                        const item = nextInventory.find(i => i.itemId === c.itemId);
                        if (!item || item.count < c.count) {
                            hasMats = false;
                            break;
                        }
                   }

                   if (hasMats) {
                       cost.forEach(c => {
                            const itemIdx = nextInventory.findIndex(i => i.itemId === c.itemId);
                            if (itemIdx > -1) {
                                nextInventory[itemIdx].count -= c.count;
                                if(nextInventory[itemIdx].count <= 0) nextInventory.splice(itemIdx, 1);
                            }
                       });
                       nextBuildings[buildingId] = lvl + 1;
                   } else {
                       setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
                       actionProgressRef.current = 0;
                       return;
                   }
              }
          } else if (currentState.activeAction?.startsWith('enhance_')) {
              const itemId = currentState.activeAction.replace('enhance_', '');
              const item = ITEMS[itemId];
              const lvl = nextItemLevels[itemId] || 0;
              const cost = getEnhanceCost(item, lvl);
              
              if (nextWallet.gold >= cost.gold) {
                  const matIdx = nextInventory.findIndex(i => i.itemId === cost.materialId);
                  if (matIdx > -1 && nextInventory[matIdx].count >= cost.materialCount) {
                      nextWallet.gold -= cost.gold;
                      nextInventory[matIdx].count -= cost.materialCount;
                      if(nextInventory[matIdx].count <= 0) nextInventory.splice(matIdx, 1);

                      const baseSuccess = getEnhanceSuccessRate(lvl);
                      const bonus = stats.enhanceChance || 0;
                      const finalSuccess = Math.min(1.0, baseSuccess * (1 + bonus/100));

                      if (Math.random() <= finalSuccess) {
                          nextItemLevels[itemId] = lvl + 1;
                          if (nextItemLevels[itemId] > nextStatistics.maxEnhanceLevel) {
                              nextStatistics.maxEnhanceLevel = nextItemLevels[itemId];
                          }
                      } else {
                          nextItemLevels[itemId] = Math.floor(lvl * 0.5);
                      }
                  } else {
                      setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
                      actionProgressRef.current = 0;
                      return;
                  }
              } else {
                  setGameState(prev => ({ ...prev, activeAction: null, actionProgress: 0 }));
                  actionProgressRef.current = 0;
                  return;
              }
          } else if (currentState.activeAction === 'fishing') {
              // Fishing consumption (Bait)
              let usedBait = false;
              if (currentState.selectedBaitId) {
                  const baitIdx = nextInventory.findIndex(i => i.itemId === currentState.selectedBaitId);
                  if (baitIdx > -1) {
                      nextInventory[baitIdx].count--;
                      if(nextInventory[baitIdx].count <= 0) nextInventory.splice(baitIdx, 1);
                      usedBait = true;
                  }
              }
          }

          // Rewards
          if (staticAction && staticAction.outputs) {
              // Statistics
              if (staticAction.skill === SkillType.Crafting || staticAction.skill === SkillType.Cooking || staticAction.skill === SkillType.Smithing) {
                  nextStatistics.itemsCrafted++;
              } else {
                  nextStatistics.itemsGathered++;
              }

              staticAction.outputs.forEach(out => {
                  const chance = out.chance * (1 + (stats.luck || 0));
                  if(Math.random() <= chance) {
                      const baseMin = out.amount[0];
                      const baseMax = out.amount[1];
                      const multiplier = 1 + (stats.greed || 0);
                      const amt = Math.floor((Math.random() * (baseMax - baseMin + 1) + baseMin) * multiplier);
                      
                      if (amt > 0) {
                          const existing = nextInventory.find(i => i.itemId === out.itemId);
                          if(existing) existing.count += amt;
                          else nextInventory.push({ itemId: out.itemId, count: amt });
                      }
                  }
              });
          } else if (currentState.activeAction === 'fishing') {
              nextStatistics.itemsGathered++;
              // Fishing Drop Logic
              const allItems = Object.values(ITEMS);
              const baitItem = currentState.selectedBaitId ? ITEMS[currentState.selectedBaitId] : null;
              
              let baitLuck = 0;
              if (baitItem && baitItem.stats?.fishingLuck) {
                  baitLuck = baitItem.stats.fishingLuck;
              }
              const totalFishingLuck = (stats.fishingLuck || 0) + baitLuck;
              
              const weightedItems = allItems.map(item => {
                  if (item.type === ItemType.Currency) return null; 
                  
                  let weight = 10000 / (item.value + 1);
                  if (totalFishingLuck > 0) {
                      weight *= (1 + (totalFishingLuck * item.value) / 5000);
                  }
                  if (item.icon === 'Fish' || item.id.toLowerCase().includes('fish')) {
                      weight *= 2;
                  }

                  return { item, weight };
              }).filter(i => i !== null) as { item: any, weight: number }[];

              const totalWeight = weightedItems.reduce((acc, curr) => acc + curr.weight, 0);
              let random = Math.random() * totalWeight;
              
              let foundItem = null;
              for (const entry of weightedItems) {
                  random -= entry.weight;
                  if (random <= 0) {
                      foundItem = entry.item;
                      break;
                  }
              }

              if (foundItem) {
                  const existing = nextInventory.find(i => i.itemId === foundItem.id);
                  if (existing) existing.count++;
                  else nextInventory.push({ itemId: foundItem.id, count: 1 });
              }
          }

          // XP
          const skillToLevel = nextSkills[skillType];
          const xpGain = Math.floor(xpReward * (1 + (stats.xpBonus || 0) / 100));
          skillToLevel.xp += xpGain;

          if (skillToLevel.xp >= skillToLevel.maxXp) {
              skillToLevel.level++;
              skillToLevel.xp -= skillToLevel.maxXp;
              skillToLevel.maxXp = getXpForLevel(skillToLevel.level);
          }

          // Achievement Check
          const achResult = checkAchievements(currentState, nextStatistics, nextWallet);
          const finalUnlocked = [...currentState.unlockedAchievements, ...achResult.newUnlocks];
          nextWallet.gems += achResult.gemsReward;
          nextWallet.gold += achResult.goldReward;
          nextStatistics.totalGoldEarned += achResult.goldReward;

          setGameState(prev => {
              // Handle bait running out in state
              let nextSelectedBaitId = prev.selectedBaitId;
              if (prev.activeAction === 'fishing' && prev.selectedBaitId) {
                  const baitLeft = nextInventory.find(i => i.itemId === prev.selectedBaitId);
                  if (!baitLeft) nextSelectedBaitId = null;
              }
              
              // For dynamic duration actions (fishing), reset start time to re-roll duration
              const nextStartTime = (prev.activeAction === 'fishing') ? Date.now() : prev.activeActionStartTime;

              return {
                  ...prev,
                  skills: nextSkills,
                  inventory: nextInventory,
                  wallet: nextWallet,
                  buildings: nextBuildings,
                  itemLevels: nextItemLevels,
                  selectedBaitId: nextSelectedBaitId,
                  activeActionStartTime: nextStartTime,
                  actionProgress: 0,
                  statistics: nextStatistics,
                  unlockedAchievements: finalUnlocked
              };
          });
      } else {
        setGameState(prev => ({
            ...prev,
            actionProgress: progressPercent,
            statistics: nextStatistics
        }));
      }

    }, TICK_RATE);

    return () => clearInterval(tick);
  }, []);

  const handleCodeSubmit = (code: string) => {
    const cleanCode = code.trim().toLowerCase();
    if (cleanCode === 'test') {
      setGameState(prev => {
        const newSkills = { ...prev.skills };
        (Object.keys(newSkills) as SkillType[]).forEach(key => {
          newSkills[key] = {
            ...newSkills[key],
            level: 100,
            xp: 0,
            maxXp: getXpForLevel(100),
            // Fix: Grant points for Combat skill
            ...(key === SkillType.Combat ? { points: 100 } : {})
          };
        });
        return { ...prev, skills: newSkills };
      });
    } else if (cleanCode === 'reset') {
      localStorage.removeItem('starry_rpg_save');
      
      const freshSkills = {} as Record<SkillType, any>;
      Object.values(SkillType).forEach(s => {
          freshSkills[s] = { level: 1, xp: 0, maxXp: 100 };
      });
      if(freshSkills[SkillType.Combat]) freshSkills[SkillType.Combat].points = 0;

      // Manually construct fresh state to ensure inventory is empty and avoid reference pollution
      const freshState: GameState = INITIAL_STATE;

      setGameState(freshState);
      stateRef.current = freshState;
      actionProgressRef.current = 0;
      regenAccumulatorRef.current = 0;
      
      setSelectedSkill(SkillType.Farming);
      setViewMode('production');
      setOfflineGains(null);
    }
    setIsCodeModalOpen(false);
  };

  const stats = getPlayerStats;

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans select-none md:flex-row flex-col relative">
       
       {/* Toasts */}
       <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
           {toasts.map(toast => (
               <div key={toast.id} className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in slide-in-from-right fade-in duration-300">
                   <div className={`p-2 rounded-full ${toast.color}`}>
                       <Icon name={toast.icon} size={20} className="text-white" />
                   </div>
                   <div>
                       <div className="font-bold text-sm text-white">{toast.message}</div>
                       <div className="text-xs text-slate-400 font-mono">{t(toast.sub, language)}</div>
                   </div>
               </div>
           ))}
       </div>

       {/* Sidebar Container */}
       <div className={`
          flex-shrink-0 bg-slate-900 border-r border-slate-800
          md:w-64 md:block md:static md:h-full
          ${mobileTab === 'skills' ? 'block w-full h-full absolute inset-0 z-20 pb-16' : 'hidden'}
       `}>
          <Sidebar 
             state={gameState} 
             lang={language} 
             selectedSkill={selectedSkill}
             onSelectSkill={(s) => {
                 setSelectedSkill(s);
                 if(s === SkillType.Combat) setViewMode('combat');
                 else setViewMode('production');
                 
                 // Auto switch to game view on mobile after selection
                 if (window.innerWidth < 768) {
                     setMobileTab('game');
                 }
             }} 
          />
       </div>

       {/* Action Area Container */}
       <div className={`
          flex-1 flex flex-col min-w-0 bg-slate-950
          md:block md:static md:h-full
          ${mobileTab === 'game' ? 'block w-full h-full absolute inset-0 z-10 pb-16 md:pb-0' : 'hidden'}
       `}>
          <ActionArea 
             state={gameState} 
             lang={language}
             selectedSkill={selectedSkill}
             mode={viewMode}
             playerStats={stats}
             onToggleAction={(id) => {
                 if(gameState.activeAction === id) {
                     setGameState(prev => ({...prev, activeAction: null, actionProgress: 0}));
                     actionProgressRef.current = 0;
                 } else {
                     setGameState(prev => ({...prev, activeAction: id, activeActionStartTime: Date.now(), actionProgress: 0}));
                     actionProgressRef.current = 0;
                 }
             }}
             onStartCombat={(enemyId) => {
                 setGameState(prev => ({
                     ...prev, 
                     activeAction: null, // Combat stops production logic (enforced mutual exclusivity)
                     actionProgress: 0,
                     combat: { ...prev.combat, isActive: true, enemyId, currentEnemyHp: ENEMIES.find(e=>e.id===enemyId)?.hp || 100, log: [], buffs: [] }
                 }));
                 actionProgressRef.current = 0;
             }}
             onStopCombat={() => {
                 setGameState(prev => ({
                     ...prev, 
                     combat: { ...prev.combat, isActive: false, enemyId: null, buffs: [] }
                 }));
             }}
             onUnlockUpgrade={(upId) => {
                 const up = COMBAT_UPGRADES.find(u => u.id === upId);
                 if(up && gameState.skills[SkillType.Combat].points && gameState.skills[SkillType.Combat].points! >= up.cost) {
                     setGameState(prev => ({
                         ...prev,
                         combatUpgrades: [...prev.combatUpgrades, upId],
                         skills: {
                             ...prev.skills,
                             [SkillType.Combat]: {
                                 ...prev.skills[SkillType.Combat],
                                 points: (prev.skills[SkillType.Combat].points || 0) - up.cost
                             }
                         }
                     }));
                 }
             }}
             onEnhance={() => {}}
             onConstruct={() => {}}
             onSelectFood={(itemId) => {
                 setGameState(prev => ({ ...prev, selectedFoodId: itemId }));
             }}
             onSelectBait={(itemId) => {
                 setGameState(prev => ({ ...prev, selectedBaitId: itemId }));
             }}
          />
       </div>

       {/* Inventory Container */}
       <div className={`
          flex-shrink-0 bg-slate-900 border-l border-slate-800
          md:w-80 md:block md:static md:h-full
          ${mobileTab === 'inventory' ? 'block w-full h-full absolute inset-0 z-20 pb-16' : 'hidden'}
       `}>
          <Inventory 
             state={gameState} 
             lang={language}
             playerStats={stats}
             onEquip={(id) => {
                 const item = ITEMS[id];
                 if(item && item.slot) {
                     setGameState(prev => ({
                         ...prev,
                         equippedItems: { ...prev.equippedItems, [item.slot!]: id }
                     }));
                 }
             }}
             onUnequip={(slot) => {
                 setGameState(prev => {
                     const next = { ...prev.equippedItems };
                     delete next[slot];
                     return { ...prev, equippedItems: next };
                 });
             }}
             onSell={(itemId, amt = 1) => {
                 setGameState(prev => {
                     const inv = [...prev.inventory];
                     const idx = inv.findIndex(i => i.itemId === itemId);
                     if(idx > -1) {
                         const countToSell = Math.min(inv[idx].count, amt);
                         inv[idx].count -= countToSell;
                         if(inv[idx].count <= 0) inv.splice(idx, 1);
                         
                         const itemValue = ITEMS[itemId]?.value || 0;
                         const goldGained = itemValue * countToSell;
                         return {
                             ...prev,
                             inventory: inv,
                             wallet: { ...prev.wallet, gold: prev.wallet.gold + goldGained },
                             statistics: { ...prev.statistics, totalGoldEarned: prev.statistics.totalGoldEarned + goldGained }
                         };
                     }
                     return prev;
                 });
             }}
             onBuy={(itemId, price) => {
                  setGameState(prev => {
                      if(prev.wallet.gold >= price) {
                          const inv = [...prev.inventory];
                          const existing = inv.find(i => i.itemId === itemId);
                          if(existing) existing.count++;
                          else inv.push({ itemId, count: 1 });
                          
                          return {
                              ...prev,
                              wallet: { ...prev.wallet, gold: prev.wallet.gold - price },
                              inventory: inv
                          };
                      }
                      return prev;
                  });
             }}
             onEnhance={() => {}}
             onToggleLanguage={() => setLanguage(l => l === 'en' ? 'zh' : 'en')}
          />
       </div>

       <OfflineModal gains={offlineGains} lang={language} onClose={() => setOfflineGains(null)} />

       {/* Mobile Bottom Navigation */}
       <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-slate-950 border-t border-slate-800 flex justify-around items-center z-50 pb-safe px-2 shadow-lg">
          <button onClick={() => setMobileTab('skills')} className={`flex flex-col items-center justify-center p-2 w-full active:bg-slate-900 transition-colors ${mobileTab === 'skills' ? 'text-blue-400' : 'text-slate-500'}`}>
             <Icon name="Book" size={24} />
             <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{t('skills', language)}</span>
          </button>
          <button onClick={() => setMobileTab('game')} className={`flex flex-col items-center justify-center p-2 w-full active:bg-slate-900 transition-colors ${mobileTab === 'game' ? 'text-blue-400' : 'text-slate-500'}`}>
             <Icon name={viewMode === 'combat' ? 'Swords' : 'Pickaxe'} size={24} />
             <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{viewMode === 'combat' ? t('exploration', language) : t('production', language)}</span>
          </button>
          <button onClick={() => setMobileTab('inventory')} className={`flex flex-col items-center justify-center p-2 w-full active:bg-slate-900 transition-colors ${mobileTab === 'inventory' ? 'text-blue-400' : 'text-slate-500'}`}>
             <Icon name="Backpack" size={24} />
             <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">{t('inventory', language)}</span>
          </button>
       </div>

       {/* Code Input Button */}
       <button
         onClick={() => setIsCodeModalOpen(true)}
         className="fixed bottom-20 right-4 z-50 p-3 bg-slate-800 text-slate-400 hover:text-white rounded-full shadow-lg border border-slate-700 hover:border-slate-500 transition-all active:scale-95 md:bottom-4"
         title={TRANSLATIONS.enter_code[language]}
       >
         <Icon name="Terminal" size={20} />
       </button>

       {/* Code Modal */}
       {isCodeModalOpen && (
         <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
           <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-sm w-full shadow-2xl p-6">
             <h3 className="text-lg font-bold text-white mb-4">{TRANSLATIONS.enter_code[language]}</h3>
             <input
               type="text"
               className="w-full bg-slate-950 border border-slate-800 rounded p-2 text-white mb-4 focus:outline-none focus:border-blue-500 font-mono"
               autoFocus
               onKeyDown={(e) => {
                 if (e.key === 'Enter') {
                   handleCodeSubmit(e.currentTarget.value);
                 }
               }}
               placeholder={TRANSLATIONS.code_placeholder[language]}
             />
             <div className="flex justify-end gap-2">
               <button 
                 onClick={() => setIsCodeModalOpen(false)}
                 className="px-4 py-2 text-slate-400 hover:text-white"
               >
                 {TRANSLATIONS.cancel[language]}
               </button>
             </div>
           </div>
         </div>
       )}
    </div>
  );
};

export default App;
