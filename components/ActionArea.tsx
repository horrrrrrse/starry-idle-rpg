import React, { useState, useEffect } from 'react';
import { GameState, Language, SkillType, EquipmentSlot, ItemType, ItemStats } from '../types';
import { ACTIONS, ITEMS, BUILDINGS, getEnhanceMultiplier, getEnhanceSuccessRate, getEnhanceCost } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';
import CombatPanel from './CombatPanel';
import Tooltip from './Tooltip';
import { ArrowBigRight, AlertTriangle, Coins, Hammer, ArrowUpCircle, Fish, Bug } from 'lucide-react';

interface ActionAreaProps {
  state: GameState;
  lang: Language;
  selectedSkill: SkillType | null;
  mode: 'production' | 'combat';
  playerStats: ItemStats; // Added prop
  onToggleAction: (actionId: string) => void;
  onStartCombat: (enemyId: string) => void;
  onStopCombat: () => void;
  onUnlockUpgrade?: (upgradeId: string) => void;
  onEnhance: (itemId: string) => void;
  onConstruct?: (buildingId: string) => void;
  onSelectFood?: (itemId: string) => void;
  onSelectBait?: (itemId: string | null) => void; // New prop for bait
}

type CraftFilter = 'all' | 'material' | 'tool' | 'gear';

const ActionArea: React.FC<ActionAreaProps> = ({ state, lang, selectedSkill, mode, playerStats, onToggleAction, onStartCombat, onStopCombat, onUnlockUpgrade, onEnhance, onConstruct, onSelectFood, onSelectBait }) => {
  const [selectedSlot, setSelectedSlot] = useState<EquipmentSlot | null>(EquipmentSlot.MainHand);
  const [craftFilter, setCraftFilter] = useState<CraftFilter>('all');
  const [hoveredItem, setHoveredItem] = useState<{ itemId: string; rect: DOMRect } | null>(null);
  const [isBaitMenuOpen, setIsBaitMenuOpen] = useState(false);

  // Helper to calculate effective duration
  // Logic MUST match App.tsx for accurate display
  const getActionDuration = (actionType: 'static' | 'construct', id: string, skillLevel: number) => {
      let baseTime = 0;
      let skillType = SkillType.Gathering;
      
      if (actionType === 'static') {
          const action = ACTIONS.find(a => a.id === id);
          if (!action) return 0;
          baseTime = action.interval;
          skillType = action.skill;
      } else if (actionType === 'construct') {
          const building = BUILDINGS.find(b => b.id === id);
          if (!building) return 0;
          const level = state.buildings[id] || 0;
          baseTime = 60000 * Math.pow(1.6, level);
          skillType = SkillType.Construction;
      }

      // Base Global Speed + Efficiency
      let speedRating = playerStats.speed || 0;
      let specificEfficiency = 0;

      // Select specific stat based on skill
      if (skillType === SkillType.Gathering) specificEfficiency = playerStats.miningSpeed || 0;
      else if (skillType === SkillType.Woodcutting) specificEfficiency = playerStats.woodSpeed || 0;
      else if (skillType === SkillType.Farming) specificEfficiency = playerStats.farmSpeed || 0;
      else if (skillType === SkillType.Cooking) specificEfficiency = playerStats.cookingSpeed || 0;
      else if (skillType === SkillType.Construction) specificEfficiency = playerStats.constructSpeed || 0;
      else if (skillType === SkillType.Crafting) specificEfficiency = playerStats.craftSpeed || 0;
      else if (skillType === SkillType.Smithing) specificEfficiency = playerStats.smithingSpeed || 0;

      // (Level - 1)%
      const levelBonus = Math.max(0, skillLevel - 1) * 0.01;
      // Global efficiency from upgrades/buildings
      const globalEfficiency = (playerStats.prodEfficiency || 0) / 100;
      
      const specificEfficiencyBonus = specificEfficiency / 100;

      return baseTime / (1 + levelBonus + (speedRating / 100) + globalEfficiency + specificEfficiencyBonus);
  };

  const formatTime = (ms: number) => {
      if (ms < 1000) return `${ms.toFixed(0)}ms`;
      if (ms < 60000) return `${(ms/1000).toFixed(1)}s`;
      const mins = Math.floor(ms / 60000);
      const secs = Math.floor((ms % 60000) / 1000);
      if (mins < 60) return `${mins}m ${secs}s`;
      const hrs = Math.floor(mins / 60);
      return `${hrs}h ${mins % 60}m`;
  };

  if (mode === 'combat') {
     return (
        <CombatPanel 
            state={state} 
            lang={lang} 
            onStartCombat={onStartCombat} 
            onStopCombat={onStopCombat} 
            onUnlockUpgrade={onUnlockUpgrade || (() => {})} 
            onSelectFood={onSelectFood || (() => {})}
        />
     );
  }

  // Fishing View
  if (selectedSkill === SkillType.Fishing) {
    const fishingLevel = state.skills[SkillType.Fishing].level;
    const isFishing = state.activeAction === 'fishing';
    const equippedMain = state.equippedItems[EquipmentSlot.MainHand];
    const equippedItem = equippedMain ? ITEMS[equippedMain] : null;
    const isFishingRod = equippedItem && equippedItem.id.toLowerCase().includes('rod');
    const selectedBait = state.selectedBaitId ? ITEMS[state.selectedBaitId] : null;

    // Filter available bait from inventory (Baits and Consumables with fishingLuck)
    const availableBait = state.inventory.filter(stack => {
       const item = ITEMS[stack.itemId];
       if (!item) return false;
       return item.type === ItemType.Bait || (item.type === ItemType.Consumable && (item.stats?.fishingLuck || 0) > 0);
    });

    return (
        <div className="flex flex-col h-full bg-slate-900/50">
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="text-blue-400">{TRANSLATIONS[SkillType.Fishing]?.[lang] || 'Fishing'}</span>
                    <span className="text-slate-500 text-sm font-normal">{TRANSLATIONS.level_short[lang]} {fishingLevel}</span>
                </h2>
                <p className="text-slate-400 text-sm mt-2">{TRANSLATIONS.fishing_desc[lang]}</p>
            </div>
            
            <div className="flex-1 p-6 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Water Background Effect */}
                <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-blue-900/40 to-transparent pointer-events-none" />

                <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-md">
                    
                    {/* Fishing Rod Display */}
                    <div className="flex flex-col items-center gap-2">
                         <div className={`w-24 h-24 rounded-full bg-slate-800 border-2 ${isFishing ? 'border-blue-400 animate-pulse' : 'border-slate-700'} flex items-center justify-center`}>
                             {equippedItem ? (
                                <Icon name={equippedItem.icon} size={48} className="text-blue-300" />
                             ) : (
                                <Fish size={48} className="text-slate-600 opacity-50" />
                             )}
                         </div>
                         <div className="text-sm font-bold text-slate-300">
                            {equippedItem ? (TRANSLATIONS[equippedItem.id]?.[lang] || equippedItem.id) : TRANSLATIONS.no_bait[lang].replace('Bait', 'Rod')} 
                         </div>
                    </div>

                    {/* Status Text */}
                    <div className="h-8 flex items-center justify-center">
                        {isFishing ? (
                            <span className="text-blue-300 font-mono animate-bounce">{TRANSLATIONS.waiting_for_bite[lang]}</span>
                        ) : (
                            <span className="text-slate-500">{TRANSLATIONS.start[lang]}</span>
                        )}
                    </div>

                    {/* Bait Selector */}
                    <div className="w-full relative">
                         <label className="text-xs text-slate-500 uppercase mb-1 block">{TRANSLATIONS.select_bait[lang]}</label>
                         <button 
                            onClick={() => setIsBaitMenuOpen(!isBaitMenuOpen)}
                            className="w-full flex items-center justify-between bg-slate-800 border border-slate-700 hover:border-blue-500 p-3 rounded-lg transition-colors"
                         >
                            <div className="flex items-center gap-3">
                                {selectedBait ? (
                                    <>
                                       <Icon name={selectedBait.icon} size={20} className="text-green-400" />
                                       <span className="text-slate-200">{TRANSLATIONS[selectedBait.id]?.[lang] || selectedBait.id}</span>
                                    </>
                                ) : (
                                    <>
                                       <Bug size={20} className="text-slate-600" />
                                       <span className="text-slate-400">{TRANSLATIONS.no_bait[lang]}</span>
                                    </>
                                )}
                            </div>
                            <span className="text-xs text-slate-500">▼</span>
                         </button>

                         {isBaitMenuOpen && (
                             <div className="absolute bottom-full left-0 w-full mb-2 bg-slate-900 border border-slate-700 rounded-lg shadow-xl max-h-48 overflow-y-auto z-50">
                                 <button
                                     onClick={() => { onSelectBait && onSelectBait(null); setIsBaitMenuOpen(false); }}
                                     className="w-full text-left px-4 py-2 hover:bg-slate-800 text-slate-400 text-sm border-b border-slate-800"
                                 >
                                     {TRANSLATIONS.no_bait[lang]}
                                 </button>
                                 {availableBait.map(stack => {
                                     const item = ITEMS[stack.itemId];
                                     const baitLuck = (item.stats?.fishingLuck || 0); // Use specific stat instead of raw value
                                     
                                     return (
                                         <button 
                                            key={stack.itemId}
                                            onClick={() => { onSelectBait && onSelectBait(stack.itemId); setIsBaitMenuOpen(false); }}
                                            className="w-full flex items-center justify-between px-4 py-2 hover:bg-slate-800 border-b border-slate-800 last:border-0"
                                         >
                                             <div className="flex items-center gap-2">
                                                 <Icon name={item.icon} size={16} />
                                                 <span className="text-sm text-slate-200">{TRANSLATIONS[item.id]?.[lang]}</span>
                                             </div>
                                             <div className="flex items-center gap-2">
                                                 <span className="text-[10px] text-green-500">{TRANSLATIONS.bait_power[lang].replace('{0}', baitLuck.toString())}</span>
                                                 <span className="text-xs font-mono text-slate-500">x{stack.count}</span>
                                             </div>
                                         </button>
                                     );
                                 })}
                             </div>
                         )}
                    </div>

                    {/* Action Button */}
                    <button
                        onClick={() => onToggleAction('fishing')}
                        disabled={!isFishing && !isFishingRod} // Must have rod to start, can stop anytime
                        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all relative overflow-hidden ${
                            isFishing
                            ? 'bg-red-500 hover:bg-red-600 text-white'
                            : isFishingRod
                                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                        }`}
                    >
                        {isFishing ? (
                           <>
                             <span className="animate-spin mr-2">●</span>
                             {TRANSLATIONS.reel_in[lang]}
                           </>
                        ) : (
                           <>
                             <Fish size={24} />
                             {TRANSLATIONS.cast_line[lang]}
                           </>
                        )}
                        {isFishing && (
                            <div className="absolute bottom-0 left-0 h-1 bg-yellow-400" 
                                style={{
                                    width: `${state.actionProgress || 0}%`,
                                    transition: (state.actionProgress || 0) === 0 ? 'none' : 'width 0.1s linear',
                                }} 
                            />
                        )}
                    </button>
                    
                    {!isFishingRod && (
                        <div className="text-xs text-red-400 bg-red-950/20 px-3 py-1 rounded border border-red-900/50">
                           Requires a Fishing Rod equipped in Main Hand.
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
  }

  // Construction View
  if (selectedSkill === SkillType.Construction) {
      const constructLevel = state.skills[SkillType.Construction].level;
      
      return (
        <div className="flex flex-col h-full bg-slate-900/50">
            {/* Header */}
            <div className="p-6 pb-2">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <span className="text-blue-400">{TRANSLATIONS[SkillType.Construction]?.[lang] || 'Construction'}</span>
                    <span className="text-slate-500 text-sm font-normal">{TRANSLATIONS.level_short[lang]} {constructLevel}</span>
                </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto min-h-0 p-6 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {BUILDINGS.map(building => {
                        const currentLevel = state.buildings[building.id] || 0;
                        const nextLevel = currentLevel + 1;
                        const isMaxed = currentLevel >= building.maxLevel;
                        const cost = building.getCost(currentLevel);
                        const stats = building.getStats(currentLevel);
                        const nextStats = building.getStats(nextLevel);
                        
                        const actionId = `construct_${building.id}`;
                        const isActive = state.activeAction === actionId;
                        
                        // Check afford
                        const canAfford = !isMaxed && cost.every(c => {
                            const inInv = state.inventory.find(i => i.itemId === c.itemId);
                            return inInv && inInv.count >= c.count;
                        });

                        const duration = getActionDuration('construct', building.id, constructLevel);

                        return (
                            <div key={building.id} className={`bg-slate-900 border border-slate-700 rounded-xl p-4 flex flex-col relative overflow-hidden transition-all ${isActive ? 'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : ''}`}>
                                <div className="flex justify-between items-start mb-2 relative z-10">
                                    <div className="flex items-center gap-3">
                                        <div className="p-3 bg-slate-800 rounded-lg border border-slate-700">
                                            <Icon name={building.icon} size={28} className="text-blue-300" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-slate-200">{TRANSLATIONS[building.nameKey]?.[lang] || building.nameKey}</h3>
                                            <div className="text-xs text-slate-500">
                                                {isMaxed ? TRANSLATIONS.max_level[lang] : `${TRANSLATIONS.level_short[lang]} ${currentLevel} / ${building.maxLevel}`}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        {currentLevel > 0 && (
                                            <div className="bg-blue-900/40 text-blue-300 px-2 py-1 rounded text-xs font-bold border border-blue-700/50 inline-block mb-1">
                                                {TRANSLATIONS.level_short[lang]} {currentLevel}
                                            </div>
                                        )}
                                        {!isMaxed && (
                                            <div className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-1 rounded">
                                                {formatTime(duration)}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="text-sm text-slate-400 mb-4 h-10 relative z-10">
                                    {TRANSLATIONS[building.descriptionKey]?.[lang] || building.descriptionKey}
                                </div>

                                {/* Stats Preview */}
                                <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800 mb-4 relative z-10">
                                    {Object.entries(stats).map(([key, val]) => (
                                        <div key={key} className="flex justify-between text-xs mb-1">
                                            <span className="text-slate-500 capitalize">{TRANSLATIONS[key]?.[lang] || key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                            <span className="text-green-400 font-mono">+{typeof val === 'number' && val % 1 !== 0 ? val.toFixed(2) : val}</span>
                                        </div>
                                    ))}
                                    {!isMaxed && (
                                        <div className="border-t border-slate-800 mt-2 pt-1">
                                            <div className="text-[10px] text-slate-500 mb-1">{TRANSLATIONS.next_level_label[lang]}</div>
                                            {Object.entries(nextStats).map(([key, val]) => (
                                            <div key={key} className="flex justify-between text-xs">
                                                <span className="text-slate-500 capitalize">{TRANSLATIONS[key]?.[lang] || key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                                <span className="text-blue-400 font-mono">+{typeof val === 'number' && val % 1 !== 0 ? val.toFixed(2) : val}</span>
                                            </div>
                                        ))}
                                        </div>
                                    )}
                                </div>

                                {/* Cost */}
                                {!isMaxed ? (
                                    <div className="flex flex-wrap gap-2 mb-4 relative z-10">
                                        {cost.map((c, idx) => {
                                            const inInv = state.inventory.find(i => i.itemId === c.itemId);
                                            const count = inInv ? inInv.count : 0;
                                            const hasEnough = count >= c.count;
                                            return (
                                                <div 
                                                  key={idx} 
                                                  className={`flex items-center gap-1 text-xs px-2 py-1 rounded border cursor-help ${hasEnough ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-red-900/20 border-red-900 text-red-400'}`}
                                                  onMouseEnter={(e) => setHoveredItem({ itemId: c.itemId, rect: e.currentTarget.getBoundingClientRect() })}
                                                  onMouseLeave={() => setHoveredItem(null)}
                                                >
                                                    <Icon name={ITEMS[c.itemId].icon} size={12} />
                                                    <span>{count}</span>
                                                    <span className="text-[10px] opacity-70">/ {c.count}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="mb-4 text-center text-green-500 font-bold text-sm py-2 bg-green-900/20 rounded border border-green-900/50 relative z-10">
                                        {TRANSLATIONS.fully_upgraded[lang]}
                                    </div>
                                )}

                                {/* Action */}
                                {!isMaxed && (
                                    <button
                                        onClick={() => onToggleAction(actionId)}
                                        disabled={!isActive && !canAfford}
                                        className={`w-full py-2 rounded font-bold text-sm flex items-center justify-center gap-2 relative z-10 transition-all ${
                                            isActive
                                            ? 'bg-red-500 hover:bg-red-600 text-white'
                                            : canAfford 
                                                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg active:scale-95' 
                                                : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                                        }`}
                                    >
                                        {isActive ? (
                                            <>
                                                <span className="animate-spin mr-1">●</span>
                                                {TRANSLATIONS.stop[lang]}
                                            </>
                                        ) : (
                                            <>
                                                <ArrowUpCircle size={16} />
                                                {currentLevel === 0 ? TRANSLATIONS.construct[lang] : TRANSLATIONS.upgrade[lang]}
                                            </>
                                        )}
                                    </button>
                                )}
                                
                                {isActive && (
                                    <div className="absolute bottom-0 left-0 h-1 bg-yellow-400 z-20" 
                                        style={{
                                            width: `${state.actionProgress || 0}%`,
                                            transition: (state.actionProgress || 0) === 0 ? 'none' : 'width 0.1s linear',
                                        }} 
                                    />
                                )}
                                
                                {/* Background Decoration */}
                                <Icon name={building.icon} className="absolute -bottom-4 -right-4 text-slate-800 opacity-20 pointer-events-none" size={120} />
                            </div>
                        );
                    })}
                </div>
            </div>
            {hoveredItem && (
                 <Tooltip 
                   item={ITEMS[hoveredItem.itemId]} 
                   level={state.itemLevels[hoveredItem.itemId] || 0}
                   rect={hoveredItem.rect} 
                   lang={lang} 
                 />
            )}
        </div>
      );
  }

  // Smithing / Enhancement View
  if (selectedSkill === SkillType.Smithing) {
    const equippedItems = state.equippedItems || {};
    const itemLevels = state.itemLevels || {};
    const equippedId = selectedSlot ? equippedItems[selectedSlot] : null;
    const equippedItem = equippedId ? ITEMS[equippedId] : null;
    const currentItemLevel = equippedId ? (itemLevels[equippedId] || 0) : 0;
    
    const actionId = equippedId ? `enhance_${equippedId}` : '';
    const isActive = state.activeAction === actionId;
    
    // Cost
    const cost = equippedItem ? getEnhanceCost(equippedItem, currentItemLevel) : null;
    const hasGold = cost ? state.wallet.gold >= cost.gold : false;
    const matInInv = cost ? state.inventory.find(i => i.itemId === cost.materialId) : null;
    const matCount = matInInv ? matInInv.count : 0;
    const hasMats = cost ? matCount >= cost.materialCount : false;
    const canAfford = hasGold && hasMats;

    // --- Success Rate Calculation ---
    // 1. Skill Bonus: (Level - 1) * 1%
    const smithingSkill = state.skills[SkillType.Smithing];
    const smithingLevel = smithingSkill ? smithingSkill.level : 1;
    const skillBonus = Math.max(0, smithingLevel - 1); // Percent

    // 2. Equipment Bonus is already in playerStats
    const equipBonus = playerStats.enhanceChance || 0;

    const totalBonusPct = skillBonus + equipBonus; // Building and Upgrades already in playerStats
    const baseSuccessRate = getEnhanceSuccessRate(currentItemLevel);
    // Formula: Base * (1 + TotalBonus/100)
    const successRate = Math.min(1.0, baseSuccessRate * (1 + totalBonusPct / 100));

    const multiplierCurrent = getEnhanceMultiplier(currentItemLevel);
    const multiplierNext = getEnhanceMultiplier(currentItemLevel + 1);

    return (
       <div className="flex flex-col h-full bg-slate-900/50">
          <div className="p-6 border-b border-slate-800 bg-slate-900/80">
             <h2 className="text-2xl font-bold text-white flex items-center gap-3">
               <span className="text-blue-400">{TRANSLATIONS[SkillType.Smithing]?.[lang] || 'Enhancement'}</span>
               <span className="text-slate-500 text-sm font-normal">{TRANSLATIONS.level_short[lang]} {smithingLevel} (+{skillBonus}% {TRANSLATIONS.success_rate[lang]})</span>
             </h2>
          </div>
          
          <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
             {/* Equipment Select */}
             <div className="w-full md:w-64 bg-slate-950 border-r border-slate-800 p-4 overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-1 gap-3">
                   {Object.values(EquipmentSlot).map(slot => {
                       const id = equippedItems[slot];
                       const item = id ? ITEMS[id] : null;
                       const isSlotSelected = selectedSlot === slot;
                       
                       return (
                           <button 
                             key={slot}
                             onClick={() => setSelectedSlot(slot)}
                             className={`p-3 rounded-lg border-2 flex items-center gap-3 transition-all ${
                               isSlotSelected ? 'bg-blue-900/30 border-blue-500' : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                             }`}
                           >
                              <div className="w-10 h-10 bg-slate-950 rounded flex items-center justify-center">
                                 {item ? <Icon name={item.icon} className={isSlotSelected ? 'text-blue-400' : 'text-slate-500'} /> : <span className="text-[10px] text-slate-700">{slot[0]}</span>}
                              </div>
                              <div className="text-left overflow-hidden">
                                 <div className="text-xs text-slate-500 uppercase">{slot}</div>
                                 <div className="text-sm font-bold truncate text-slate-200">{item ? (TRANSLATIONS[item.id]?.[lang] || item.id) : '-'}</div>
                                 {item && itemLevels[item.id] ? <div className="text-xs text-green-500">+{itemLevels[item.id]}</div> : null}
                              </div>
                           </button>
                       );
                   })}
                </div>
             </div>

             {/* Anvil Area */}
             <div className="flex-1 p-8 flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 relative overflow-y-auto">
                 {equippedItem ? (
                     <div className="max-w-md w-full flex flex-col items-center animate-in fade-in zoom-in duration-300">
                        {/* Item Preview */}
                        <div className={`transition-transform duration-300 ${isActive ? 'scale-110' : ''}`}>
                            <div className={`w-32 h-32 bg-slate-800 rounded-2xl border-2 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.15)] mb-6 relative ${isActive ? 'border-yellow-500 animate-pulse' : 'border-blue-500/50'}`}>
                                <Icon name={equippedItem.icon} size={64} className="text-blue-200" />
                                <div className="absolute -top-3 -right-3 bg-blue-600 text-white font-bold px-3 py-1 rounded-full border border-blue-400 shadow-lg">
                                    +{currentItemLevel}
                                </div>
                            </div>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-white mb-2">{TRANSLATIONS[equippedItem.id]?.[lang] || equippedItem.id}</h3>
                        
                        {/* Stats Change */}
                        <div className="flex items-center gap-6 mb-8 w-full justify-center">
                             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center min-w-[100px]">
                                <div className="text-xs text-slate-500 uppercase mb-1">{TRANSLATIONS.current_stats[lang]}</div>
                                <div className="text-2xl font-mono text-slate-300">x{multiplierCurrent.toFixed(2)}</div>
                             </div>
                             <ArrowBigRight className="text-blue-500 animate-pulse" size={32} />
                             <div className="bg-blue-900/20 p-4 rounded-xl border border-blue-600/50 text-center min-w-[100px]">
                                <div className="text-xs text-blue-400 uppercase mb-1">{TRANSLATIONS.next_stats[lang]}</div>
                                <div className="text-2xl font-mono text-green-400">x{multiplierNext.toFixed(2)}</div>
                             </div>
                        </div>

                        {/* Success Rate */}
                        <div className="w-full bg-slate-800/50 rounded-lg p-4 mb-6 border border-slate-700">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-slate-400">{TRANSLATIONS.success_rate[lang]}</span>
                                <span className={`text-xl font-bold ${successRate > 0.8 ? 'text-green-400' : successRate > 0.5 ? 'text-yellow-400' : 'text-red-400'}`}>
                                    {Math.floor(successRate * 100)}%
                                </span>
                            </div>
                            {/* Breakdown */}
                            <div className="flex gap-2 text-[10px] justify-end flex-wrap">
                               <span className="px-2 py-1 rounded bg-slate-900 text-blue-300 border border-slate-700">
                                  {TRANSLATIONS.skill_bonus[lang]}: +{skillBonus}%
                               </span>
                               {equipBonus > 0 && (
                                   <span className="px-2 py-1 rounded bg-slate-900 text-purple-300 border border-slate-700">
                                      {TRANSLATIONS.bonuses_include[lang].replace('{0}', equipBonus.toString())}
                                   </span>
                               )}
                            </div>
                            
                            {currentItemLevel > 0 && (
                                <div className="mt-3 flex items-center gap-2 text-xs text-red-400 bg-red-950/30 p-2 rounded border border-red-900/50">
                                   <AlertTriangle size={14} />
                                   {TRANSLATIONS.fail_penalty[lang]}
                                </div>
                            )}
                        </div>

                        {/* Cost & Action */}
                        {cost && (
                           <div className="flex gap-4 mb-6 w-full">
                               <div className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border ${hasGold ? 'bg-slate-900 border-slate-700' : 'bg-red-900/10 border-red-800'}`}>
                                  <Coins size={20} className="text-yellow-500" />
                                  <span className={`font-bold ${hasGold ? 'text-white' : 'text-red-400'}`}>{cost.gold}</span>
                               </div>
                               <div 
                                 className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border cursor-help ${hasMats ? 'bg-slate-900 border-slate-700' : 'bg-red-900/10 border-red-800'}`}
                                 onMouseEnter={(e) => setHoveredItem({ itemId: cost.materialId, rect: e.currentTarget.getBoundingClientRect() })}
                                 onMouseLeave={() => setHoveredItem(null)}
                               >
                                  <Icon name={ITEMS[cost.materialId]?.icon || 'Box'} size={20} className="text-slate-300" />
                                  <span className={`font-bold ${hasMats ? 'text-white' : 'text-red-400'}`}>{matCount} / {cost.materialCount}</span>
                               </div>
                           </div>
                        )}

                        <button
                            onClick={() => onToggleAction(actionId)}
                            disabled={!isActive && !canAfford}
                            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all relative overflow-hidden ${
                                isActive 
                                ? 'bg-red-500 hover:bg-red-600 text-white'
                                : canAfford 
                                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-[1.02] active:scale-[0.98]'
                                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                            }`}
                        >
                            {isActive ? (
                               <>
                                 <span className="animate-spin mr-2">●</span>
                                 {TRANSLATIONS.enhancing[lang]} ({TRANSLATIONS.stop[lang]})
                               </>
                            ) : (
                               <>
                                 <Hammer size={24} />
                                 {TRANSLATIONS.enhance[lang]}
                               </>
                            )}
                            {isActive && (
                                <div className="absolute bottom-0 left-0 h-1 bg-yellow-400 z-20" 
                                    style={{
                                        width: `${state.actionProgress || 0}%`,
                                        transition: (state.actionProgress || 0) === 0 ? 'none' : 'width 0.1s linear',
                                    }} 
                                />
                            )}
                        </button>
                     </div>
                 ) : (
                     <div className="text-center text-slate-500">
                        <Icon name="Search" size={48} className="mx-auto mb-4 opacity-50" />
                        <p>{TRANSLATIONS.select_equip_prompt?.[lang] || 'Select an equipped item to enhance'}</p>
                     </div>
                 )}
             </div>
             {hoveredItem && (
                 <Tooltip 
                   item={ITEMS[hoveredItem.itemId]} 
                   level={state.itemLevels[hoveredItem.itemId] || 0}
                   rect={hoveredItem.rect} 
                   lang={lang} 
                 />
            )}
          </div>
       </div>
    );
  }

  // Production View
  if (!selectedSkill) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <Icon name="Gamepad2" size={64} className="mb-4 opacity-50" />
        <p className="text-lg">{TRANSLATIONS.select_skill_prompt[lang]}</p>
      </div>
    );
  }

  let availableActions = ACTIONS.filter(a => a.skill === selectedSkill);

  // Crafting Filters
  if (selectedSkill === SkillType.Crafting) {
      if (craftFilter !== 'all') {
          availableActions = availableActions.filter(action => {
              const outputItem = ITEMS[action.outputs[0].itemId];
              if (!outputItem) return false;

              if (craftFilter === 'material') {
                  return outputItem.type === ItemType.Resource || outputItem.type === ItemType.Consumable;
              } else if (craftFilter === 'tool') {
                  const id = outputItem.id.toLowerCase();
                  const isTool = id.includes('pickaxe') || id.includes('axe') || id.includes('scythe') || id.includes('knife') || id.includes('pan') || id.includes('hammer') || id.includes('glove') || id.includes('tongs') || id.includes('rod');
                  return outputItem.type === ItemType.Equipment && isTool;
              } else if (craftFilter === 'gear') {
                  const id = outputItem.id.toLowerCase();
                  const isTool = id.includes('pickaxe') || id.includes('axe') || id.includes('scythe') || id.includes('knife') || id.includes('pan') || id.includes('hammer') || id.includes('glove') || id.includes('tongs') || id.includes('rod');
                  return outputItem.type === ItemType.Equipment && !isTool;
              }
              return true;
          });
      }
  }

  return (
    <div className="flex flex-col h-full bg-slate-900/50">
      <div className="p-6 pb-2">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
            {/* SAFE TRANSLATION ACCESS */}
            <span className="text-blue-400">{TRANSLATIONS[selectedSkill]?.[lang] || selectedSkill}</span>
            <span className="text-slate-500 text-sm font-normal">{TRANSLATIONS.actions[lang]}</span>
            </h2>

            {selectedSkill === SkillType.Crafting && (
                <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                    {(['all', 'material', 'tool', 'gear'] as CraftFilter[]).map(filter => (
                        <button
                            key={filter}
                            onClick={() => setCraftFilter(filter)}
                            className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                                craftFilter === filter ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
                            }`}
                        >
                            {TRANSLATIONS[`filter_${filter}`]?.[lang] || filter}
                        </button>
                    ))}
                </div>
            )}
        </div>
      </div>
     
      <div className="flex-1 overflow-y-auto min-h-0 p-6 pt-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
            {availableActions.map(action => {
            const currentSkillLevel = state.skills[action.skill] ? state.skills[action.skill].level : 1;
            const isLocked = currentSkillLevel < action.levelReq;
            const isActive = state.activeAction === action.id;
            
            // Speed calculations
            const effectiveInterval = getActionDuration('static', action.id, currentSkillLevel);

            // Check requirements
            let canAfford = true;
            if (action.inputs) {
                canAfford = action.inputs.every(input => {
                    const item = state.inventory.find(i => i.itemId === input.itemId);
                    return item && item.count >= input.count;
                });
            }

            return (
                <div 
                key={action.id}
                className={`relative overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                    isLocked 
                    ? 'bg-slate-900 border-slate-800 opacity-60 grayscale cursor-not-allowed' 
                    : isActive
                        ? 'bg-slate-800 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.15)] transform scale-[1.02]'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-600'
                }`}
                >
                <div className={`h-24 ${action.color} flex items-center justify-center relative`}>
                    <div 
                       className="p-4 bg-black/20 rounded-full backdrop-blur-sm cursor-help"
                       onMouseEnter={(e) => setHoveredItem({ itemId: action.outputs[0].itemId, rect: e.currentTarget.getBoundingClientRect() })}
                       onMouseLeave={() => setHoveredItem(null)}
                    >
                        <Icon name={ITEMS[action.outputs[0].itemId].icon} size={32} className="text-white drop-shadow-lg" />
                    </div>
                </div>

                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-slate-100">
                        {TRANSLATIONS[action.nameKey]?.[lang] || action.nameKey}
                    </h3>
                    <div className="text-right">
                        <span className="text-xs font-mono bg-slate-950 px-2 py-1 rounded text-slate-400">
                        {formatTime(effectiveInterval)}
                        </span>
                    </div>
                    </div>

                    {/* Inputs & Outputs */}
                    <div className="space-y-2 mb-4">
                    
                    {/* Inputs */}
                    {action.inputs && action.inputs.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-1">
                            <span className="text-[10px] text-slate-500 uppercase w-full">{TRANSLATIONS.requires[lang]}</span>
                            {action.inputs.map((input, idx) => {
                            const hasItem = state.inventory.find(i => i.itemId === input.itemId);
                            const hasCount = hasItem ? hasItem.count : 0;
                            const isMissing = hasCount < input.count;
                            return (
                                <div 
                                  key={idx} 
                                  className={`flex items-center gap-1 text-xs px-2 py-1 rounded border cursor-help ${isMissing ? 'bg-red-900/20 border-red-800 text-red-300' : 'bg-slate-950/50 border-slate-800 text-slate-300'}`}
                                  onMouseEnter={(e) => setHoveredItem({ itemId: input.itemId, rect: e.currentTarget.getBoundingClientRect() })}
                                  onMouseLeave={() => setHoveredItem(null)}
                                >
                                <Icon name={ITEMS[input.itemId].icon} size={12} />
                                <span>{TRANSLATIONS[input.itemId]?.[lang]}</span>
                                <span className={`${isMissing ? 'text-red-400' : 'text-slate-500'} ml-1 text-[10px]`}>
                                    {hasCount} / {input.count}
                                </span>
                                </div>
                            );
                            })}
                        </div>
                    )}

                    {/* Outputs */}
                    <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] text-slate-500 uppercase w-full">{TRANSLATIONS.produces[lang]}</span>
                        {action.outputs.map((out, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-1 text-xs text-slate-300 bg-slate-950/50 px-2 py-1 rounded border border-slate-800 cursor-help"
                          onMouseEnter={(e) => setHoveredItem({ itemId: out.itemId, rect: e.currentTarget.getBoundingClientRect() })}
                          onMouseLeave={() => setHoveredItem(null)}
                        >
                            <Icon name={ITEMS[out.itemId].icon} size={12} />
                            <span>{TRANSLATIONS[out.itemId]?.[lang]}</span>
                        </div>
                        ))}
                    </div>
                    
                    <div className="text-xs text-blue-300 mt-1">
                        +{action.xpReward} XP
                    </div>
                    </div>

                    {isLocked ? (
                    <div className="w-full py-2 bg-slate-950 text-slate-500 text-center rounded font-bold text-sm">
                        {TRANSLATIONS.locked[lang].replace('{0}', action.levelReq.toString())}
                    </div>
                    ) : (
                    <button
                        onClick={() => onToggleAction(action.id)}
                        disabled={!isActive && !canAfford}
                        className={`w-full py-2 rounded font-bold text-sm transition-colors ${
                        isActive 
                            ? 'bg-red-500 hover:bg-red-600 text-white' 
                            : !canAfford
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                            : 'bg-blue-600 hover:bg-blue-500 text-white'
                        }`}
                    >
                        {isActive ? TRANSLATIONS.stop[lang] : (!canAfford ? TRANSLATIONS.insufficient[lang] : TRANSLATIONS.start[lang])}
                    </button>
                    )}
                    
                    {isActive && (
                        <div className="absolute bottom-0 left-0 h-1 bg-yellow-400" 
                            style={{
                                width: `${state.actionProgress || 0}%`,
                                transition: (state.actionProgress || 0) === 0 ? 'none' : 'width 0.1s linear',
                            }} 
                        />
                    )}
                </div>
                </div>
            );
            })}
        </div>
      </div>
      {hoveredItem && (
         <Tooltip 
           item={ITEMS[hoveredItem.itemId]} 
           level={state.itemLevels[hoveredItem.itemId] || 0}
           rect={hoveredItem.rect} 
           lang={lang} 
                 />
      )}
    </div>
  );
};

export default ActionArea;