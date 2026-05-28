

import { GameState, ItemStats } from '../types';
import { BASE_PLAYER_ATK, BASE_PLAYER_DEF, BASE_PLAYER_HP, getEnhanceMultiplier } from './mechanics';
import { ITEMS } from '../data/items';
import { COMBAT_UPGRADES, BUILDINGS } from '../data/gameData';

export const calculateStats = (state: GameState): ItemStats => {
      let stats: ItemStats = {
          atk: BASE_PLAYER_ATK,
          def: BASE_PLAYER_DEF,
          hp: BASE_PLAYER_HP,
          speed: 0,
          atkSpd: 0,
          critChance: 0,
          critDmg: 0,
          lifesteal: 0,
          thorns: 0,
          hpRegen: 0,
          resourceSave: 0,
          prodEfficiency: 0, // Global Efficiency
          luck: 0,
          greed: 0,
          enhanceChance: 0,
          // Specific Speeds
          miningSpeed: 0,
          woodSpeed: 0,
          farmSpeed: 0,
          constructSpeed: 0,
          craftSpeed: 0,
          smithingSpeed: 0,
          cookingSpeed: 0,
          fishingSpeed: 0,
          fishingLuck: 0,
          xpBonus: 0,
          // New Combat Stats
          dodge: 0,
          block: 0,
          defPen: 0,
          healBonus: 0,
          goldBonus: 0,
          hpPerKill: 0,
          gemChance: 0,
          dropRate: 0, // New
          // Economy
          shopDiscount: 0,
          sellValue: 0,
          maxInventory: 0,
          offlineBonus: 0,
          
          // Special
          lifestealPercent: 0,
          reflectPercent: 0,
          ignoreDefPercent: 0,
          hpToAtkPercent: 0,
          critSpdBuff: false,
          healOnDodge: 0, // New
      };

      // Cheat Boost
      if (state.cheats && state.cheats.speedBoost) {
        stats.prodEfficiency = (stats.prodEfficiency || 0) + 100;
      }

      // Equipment
      Object.values(state.equippedItems || {}).forEach(val => {
        const id = val as string;
        if(id && ITEMS[id]?.stats) {
          const s = ITEMS[id].stats!;
          
          // Enhancement Multiplier
          const level = (state.itemLevels && state.itemLevels[id]) || 0;
          const mult = getEnhanceMultiplier(level);

          if(s.atk) stats.atk! += Math.floor(s.atk * mult);
          if(s.def) stats.def! += Math.floor(s.def * mult);
          if(s.hp) stats.hp! += Math.floor(s.hp * mult);
          if(s.speed) stats.speed! += Math.floor(s.speed * mult);
          if(s.atkSpd) stats.atkSpd! += Math.floor(s.atkSpd * mult);
          
          if(s.critChance) stats.critChance! += s.critChance; // Don't scale % stats
          if(s.critDmg) stats.critDmg! += Math.floor(s.critDmg * mult);
          if(s.lifesteal) stats.lifesteal! += Math.floor(s.lifesteal * mult);
          if(s.thorns) stats.thorns! += Math.floor(s.thorns * mult);
          if(s.resourceSave) stats.resourceSave! += s.resourceSave;
          if(s.prodEfficiency) stats.prodEfficiency! += Math.floor(s.prodEfficiency * mult);
          if(s.enhanceChance) stats.enhanceChance! += Math.floor(s.enhanceChance * mult);
          if(s.xpBonus) stats.xpBonus! += Math.floor(s.xpBonus * mult);
          if(s.dropRate) stats.dropRate! += Math.floor(s.dropRate * mult);

          // Specific Efficiencies
          if(s.miningSpeed) stats.miningSpeed! += Math.floor(s.miningSpeed * mult);
          if(s.woodSpeed) stats.woodSpeed! += Math.floor(s.woodSpeed * mult);
          if(s.farmSpeed) stats.farmSpeed! += Math.floor(s.farmSpeed * mult);
          if(s.constructSpeed) stats.constructSpeed! += Math.floor(s.constructSpeed * mult);
          if(s.craftSpeed) stats.craftSpeed! += Math.floor(s.craftSpeed * mult);
          if(s.smithingSpeed) stats.smithingSpeed! += Math.floor(s.smithingSpeed * mult);
          if(s.cookingSpeed) stats.cookingSpeed! += Math.floor(s.cookingSpeed * mult);
          if(s.fishingSpeed) stats.fishingSpeed! += Math.floor(s.fishingSpeed * mult);
          if(s.fishingLuck) stats.fishingLuck! += Math.floor(s.fishingLuck * mult);
          
          // New Stats
          if(s.dodge) stats.dodge! += s.dodge;
          if(s.block) stats.block! += s.block;
          if(s.defPen) stats.defPen! += Math.floor(s.defPen * mult);
          if(s.healBonus) stats.healBonus! += Math.floor(s.healBonus * mult);
          if(s.goldBonus) stats.goldBonus! += Math.floor(s.goldBonus * mult);
          if(s.hpPerKill) stats.hpPerKill! += Math.floor(s.hpPerKill * mult);
          if(s.gemChance) stats.gemChance! += s.gemChance; // No scaling for small chance
          if(s.healOnDodge) stats.healOnDodge! += s.healOnDodge;
          
          if(s.shopDiscount) stats.shopDiscount! += s.shopDiscount;
          if(s.sellValue) stats.sellValue! += s.sellValue;
          if(s.maxInventory) stats.maxInventory! += s.maxInventory;
          if(s.offlineBonus) stats.offlineBonus! += s.offlineBonus;
        }
      });

      // Passive Upgrades Logic (Including Auto-Unlocks)
      const unlockedIds = new Set(state.combatUpgrades || []);
      // Ensure Core
      if(!unlockedIds.has('core')) unlockedIds.add('core');

      // Iteratively check auto-unlocks until stable
      let changed = true;
      while (changed) {
          changed = false;
          COMBAT_UPGRADES.forEach(node => {
              if (node.autoUnlockReq && !unlockedIds.has(node.id)) {
                  const reqMet = node.autoUnlockReq.every(reqId => unlockedIds.has(reqId));
                  if (reqMet) {
                      unlockedIds.add(node.id);
                      changed = true;
                  }
              }
          });
      }

      // Apply Stats
      const activeUpgrades = COMBAT_UPGRADES.filter(u => unlockedIds.has(u.id));
      
      activeUpgrades.forEach(u => {
         const s = u.stats;
         if(s.atk) stats.atk! += s.atk;
         if(s.def) stats.def! += s.def;
         if(s.hp) stats.hp! += s.hp;
         if(s.speed) stats.speed! += s.speed;
         if(s.atkSpd) stats.atkSpd! += s.atkSpd;
         if(s.critChance) stats.critChance! += s.critChance;
         if(s.critDmg) stats.critDmg! += s.critDmg;
         if(s.lifesteal) stats.lifesteal! += s.lifesteal;
         if(s.thorns) stats.thorns! += s.thorns;
         if(s.hpRegen) stats.hpRegen! += s.hpRegen;
         if(s.resourceSave) stats.resourceSave! += s.resourceSave;
         if(s.prodEfficiency) stats.prodEfficiency! += s.prodEfficiency;
         if(s.luck) stats.luck! += s.luck;
         if(s.greed) stats.greed! += s.greed;
         if(s.enhanceChance) stats.enhanceChance! += s.enhanceChance;
         if(s.xpBonus) stats.xpBonus! += s.xpBonus;
         if(s.dropRate) stats.dropRate! += s.dropRate;
         
         // Specific
         if(s.miningSpeed) stats.miningSpeed! += s.miningSpeed;
         if(s.woodSpeed) stats.woodSpeed! += s.woodSpeed;
         if(s.farmSpeed) stats.farmSpeed! += s.farmSpeed;
         if(s.fishingSpeed) stats.fishingSpeed! += s.fishingSpeed;
         if(s.fishingLuck) stats.fishingLuck! += s.fishingLuck;
         if(s.cookingSpeed) stats.cookingSpeed! += s.cookingSpeed;
         if(s.smithingSpeed) stats.smithingSpeed! += s.smithingSpeed;
         if(s.craftSpeed) stats.craftSpeed! += s.craftSpeed;
         if(s.constructSpeed) stats.constructSpeed! += s.constructSpeed;

         // New
         if(s.dodge) stats.dodge! += s.dodge;
         if(s.block) stats.block! += s.block;
         if(s.defPen) stats.defPen! += s.defPen;
         if(s.healBonus) stats.healBonus! += s.healBonus;
         if(s.goldBonus) stats.goldBonus! += s.goldBonus;
         if(s.hpPerKill) stats.hpPerKill! += s.hpPerKill;
         if(s.gemChance) stats.gemChance! += s.gemChance;
         if(s.healOnDodge) stats.healOnDodge! += s.healOnDodge;
         
         if(s.shopDiscount) stats.shopDiscount! += s.shopDiscount;
         if(s.sellValue) stats.sellValue! += s.sellValue;
         if(s.maxInventory) stats.maxInventory! += s.maxInventory;
         if(s.offlineBonus) stats.offlineBonus! += s.offlineBonus;

         // Special
         if(s.lifestealPercent) stats.lifestealPercent! += s.lifestealPercent;
         if(s.reflectPercent) stats.reflectPercent! += s.reflectPercent;
         if(s.ignoreDefPercent) stats.ignoreDefPercent! += s.ignoreDefPercent;
         if(s.hpToAtkPercent) stats.hpToAtkPercent! += s.hpToAtkPercent;
         if(s.critSpdBuff) stats.critSpdBuff = true;
      });

      // Building Buffs
      BUILDINGS.forEach(building => {
         const level = state.buildings[building.id] || 0;
         if (level > 0) {
            const s = building.getStats(level);
            if(s.atk) stats.atk! += s.atk;
            if(s.def) stats.def! += s.def;
            if(s.hp) stats.hp! += s.hp;
            if(s.speed) stats.speed! += s.speed;
            if(s.atkSpd) stats.atkSpd! += s.atkSpd;
            if(s.critChance) stats.critChance! += s.critChance;
            if(s.critDmg) stats.critDmg! += s.critDmg;
            if(s.lifesteal) stats.lifesteal! += s.lifesteal;
            if(s.thorns) stats.thorns! += s.thorns;
            if(s.hpRegen) stats.hpRegen! += s.hpRegen;
            if(s.resourceSave) stats.resourceSave! += s.resourceSave;
            if(s.prodEfficiency) stats.prodEfficiency! += s.prodEfficiency;
            if(s.luck) stats.luck! += s.luck;
            if(s.greed) stats.greed! += s.greed;
            if(s.enhanceChance) stats.enhanceChance! += s.enhanceChance;
            if(s.cookingSpeed) stats.cookingSpeed! += s.cookingSpeed;
            if(s.xpBonus) stats.xpBonus! += s.xpBonus;
         }
      });
      
      // Post-calc Special Logic
      if (stats.hpToAtkPercent && stats.hpToAtkPercent > 0) {
         stats.atk! += Math.floor(stats.hp! * (stats.hpToAtkPercent / 100));
      }

      return stats;
  };