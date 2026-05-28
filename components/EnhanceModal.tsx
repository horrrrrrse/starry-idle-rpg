
import React, { useState } from 'react';
import { GameState, Language, EquipmentSlot, ItemType } from '../types';
import { ITEMS, getEnhanceCost, getEnhanceMultiplier, getEnhanceSuccessRate, COMBAT_UPGRADES } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';
import { ArrowBigRight, Hammer, AlertTriangle } from 'lucide-react';

interface EnhanceModalProps {
  state: GameState;
  lang: Language;
  onClose: () => void;
  onEnhance: (itemId: string) => void;
}

const EnhanceModal: React.FC<EnhanceModalProps> = ({ state, lang, onClose, onEnhance }) => {
  const [selectedSlot, setSelectedSlot] = useState<EquipmentSlot | null>(EquipmentSlot.MainHand);
  const [animating, setAnimating] = useState(false);

  const equippedId = selectedSlot ? state.equippedItems[selectedSlot] : null;
  const equippedItem = equippedId ? ITEMS[equippedId] : null;
  const currentLevel = equippedId ? (state.itemLevels[equippedId] || 0) : 0;
  
  // Cost calculation
  const cost = equippedItem ? getEnhanceCost(equippedItem, currentLevel) : null;
  const hasGold = cost ? state.wallet.gold >= cost.gold : false;
  const matInInv = cost ? state.inventory.find(i => i.itemId === cost.materialId) : null;
  const matCount = matInInv ? matInInv.count : 0;
  const hasMats = cost ? matCount >= cost.materialCount : false;
  const canAfford = hasGold && hasMats;
  
  // Success Rate Calculation with Bonuses
  // Calculate Player Enhance Bonus
  let enhanceChanceBonus = 0;
  Object.values(state.equippedItems).forEach(val => {
     const id = val as string;
     if(id && ITEMS[id]?.stats?.enhanceChance) {
         const lvl = state.itemLevels[id] || 0;
         const mult = getEnhanceMultiplier(lvl);
         enhanceChanceBonus += Math.floor(ITEMS[id].stats!.enhanceChance! * mult);
     }
  });
  const unlocked = new Set(state.combatUpgrades || []);
  COMBAT_UPGRADES.forEach(u => {
     if (unlocked.has(u.id) && u.stats.enhanceChance) {
        enhanceChanceBonus += u.stats.enhanceChance;
     }
  });
  
  const baseSuccessRate = getEnhanceSuccessRate(currentLevel);
  // Apply Multiplicative Bonus: Rate * (1 + Bonus/100)
  const successRate = Math.min(1.0, baseSuccessRate * (1 + enhanceChanceBonus / 100));

  const multiplierCurrent = getEnhanceMultiplier(currentLevel);
  const multiplierNext = getEnhanceMultiplier(currentLevel + 1);

  const handleEnhanceClick = () => {
    if (canAfford && equippedId) {
      setAnimating(true);
      setTimeout(() => {
        onEnhance(equippedId);
        setAnimating(false);
      }, 800);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
           <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2">
             <Hammer className="text-blue-500" />
             {TRANSLATIONS.enhancement[lang]}
           </h2>
           <button onClick={onClose} className="text-slate-500 hover:text-slate-300">
             <Icon name="X" />
           </button>
        </div>
        
        <div className="flex flex-col md:flex-row flex-1 min-h-0">
          {/* Sidebar: Slots */}
          <div className="w-full md:w-1/3 border-r border-slate-800 bg-slate-900/50 p-4 overflow-y-auto">
             <div className="grid grid-cols-3 gap-2">
               {Object.values(EquipmentSlot).map(slot => {
                 const id = state.equippedItems[slot];
                 const item = id ? ITEMS[id] : null;
                 const isActive = selectedSlot === slot;
                 
                 return (
                   <button 
                     key={slot}
                     onClick={() => setSelectedSlot(slot)}
                     className={`aspect-square rounded-lg border-2 flex items-center justify-center relative ${
                       isActive 
                        ? 'bg-blue-900/40 border-blue-500' 
                        : 'bg-slate-800 border-slate-700 hover:border-slate-500'
                     }`}
                   >
                     {item ? (
                        <>
                           <Icon name={item.icon} size={24} className={isActive ? 'text-blue-300' : 'text-slate-400'} />
                           <div className="absolute top-0 right-1 text-xs font-bold text-green-400 drop-shadow-md">
                              {state.itemLevels[id!] ? `+${state.itemLevels[id!]}` : ''}
                           </div>
                        </>
                     ) : (
                        <span className="text-slate-600 text-[10px] uppercase">{slot}</span>
                     )}
                   </button>
                 );
               })}
             </div>
          </div>

          {/* Main Area */}
          <div className="flex-1 p-6 flex flex-col items-center justify-center relative bg-gradient-to-b from-slate-900 to-slate-950">
             {equippedItem ? (
                <>
                  <div className={`transition-transform duration-300 ${animating ? 'scale-110 animate-pulse' : ''}`}>
                    <div className="w-24 h-24 bg-slate-800 rounded-2xl border-2 border-blue-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.2)] mb-4 relative">
                        <Icon name={equippedItem.icon} size={48} className="text-blue-200" />
                        <div className="absolute -top-3 -right-3 bg-blue-600 text-white font-bold px-2 py-0.5 rounded-full border border-blue-400 shadow-lg">
                           +{currentLevel}
                        </div>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-6 text-center">{TRANSLATIONS[equippedItem.id]?.[lang] || equippedItem.id}</h3>

                  {/* Stats Comparison */}
                  <div className="flex items-center gap-4 w-full justify-center mb-6">
                     <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 text-center w-32">
                        <div className="text-xs text-slate-500 uppercase mb-1">{TRANSLATIONS.current_stats[lang]}</div>
                        <div className="text-xl font-mono text-slate-300">x{multiplierCurrent.toFixed(2)}</div>
                        <div className="text-[10px] text-slate-500">{TRANSLATIONS.stats[lang]}</div>
                     </div>
                     <ArrowBigRight className="text-blue-500 animate-pulse" />
                     <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-800 text-center w-32">
                        <div className="text-xs text-blue-400 uppercase mb-1">{TRANSLATIONS.next_stats[lang]}</div>
                        <div className="text-xl font-mono text-green-400">x{multiplierNext.toFixed(2)}</div>
                        <div className="text-[10px] text-blue-300">{TRANSLATIONS.stats[lang]}</div>
                     </div>
                  </div>
                  
                  {/* Chance */}
                  <div className="flex flex-col items-center gap-1 mb-6">
                     <div className="flex items-center gap-2">
                         <span className="text-slate-400 text-sm">{TRANSLATIONS.success_rate[lang]}:</span>
                         <span className={`font-bold ${successRate > 0.8 ? 'text-green-400' : successRate > 0.5 ? 'text-yellow-400' : 'text-red-400'}`}>
                            {Math.floor(successRate * 100)}%
                         </span>
                     </div>
                     {enhanceChanceBonus > 0 && (
                        <span className="text-xs text-indigo-400">
                          {TRANSLATIONS.bonuses_include[lang].replace('{0}', enhanceChanceBonus.toString())}
                        </span>
                     )}
                     {currentLevel > 0 && (
                        <div className="flex items-center gap-1 text-[10px] text-red-500 mt-1 bg-red-950/50 px-2 py-1 rounded border border-red-900">
                           <AlertTriangle size={10} />
                           {TRANSLATIONS.fail_penalty[lang]}
                        </div>
                     )}
                  </div>

                  {/* Cost */}
                  {cost && (
                     <div className="flex gap-4 mb-8">
                        <div className={`flex items-center gap-2 px-3 py-2 rounded border ${hasGold ? 'bg-slate-800 border-slate-700' : 'bg-red-900/20 border-red-800'}`}>
                           <Icon name="Coins" size={16} className="text-yellow-500" />
                           <span className={hasGold ? 'text-white' : 'text-red-400'}>{cost.gold}</span>
                        </div>
                        <div className={`flex items-center gap-2 px-3 py-2 rounded border ${hasMats ? 'bg-slate-800 border-slate-700' : 'bg-red-900/20 border-red-800'}`}>
                           <Icon name={ITEMS[cost.materialId]?.icon || 'Box'} size={16} className="text-slate-300" />
                           <span className={hasMats ? 'text-white' : 'text-red-400'}>{cost.materialCount} / {matCount}</span>
                        </div>
                     </div>
                  )}

                  <button
                     onClick={handleEnhanceClick}
                     disabled={!canAfford || animating}
                     className={`w-64 py-3 rounded-lg font-bold text-lg transition-all ${
                        canAfford 
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:scale-105 active:scale-95'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                     }`}
                  >
                     {animating ? TRANSLATIONS.enhancing[lang] : TRANSLATIONS.enhance[lang]}
                  </button>
                </>
             ) : (
                <div className="text-slate-500 italic flex flex-col items-center">
                   <div className="w-16 h-16 rounded-full bg-slate-800 mb-4 flex items-center justify-center">
                      <Icon name="Shirt" className="text-slate-600" />
                   </div>
                   {TRANSLATIONS.select_equip_prompt[lang]}
                </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhanceModal;
