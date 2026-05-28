
import React, { useState } from 'react';
import { GameState, Language, ItemType } from '../types';
import { ENEMIES, ITEMS } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';
import UpgradeTree from './UpgradeTree';
import Tooltip from './Tooltip';
import { Sword, Shield, Skull, Heart, BedDouble, Utensils } from 'lucide-react';

interface CombatPanelProps {
  state: GameState;
  lang: Language;
  onStartCombat: (enemyId: string) => void;
  onStopCombat: () => void;
  onUnlockUpgrade: (upgradeId: string) => void;
  onSelectFood: (itemId: string) => void;
}

const CombatPanel: React.FC<CombatPanelProps> = ({ state, lang, onStartCombat, onStopCombat, onUnlockUpgrade, onSelectFood }) => {
  const { combat } = state;
  const [tab, setTab] = useState<'battle' | 'talents'>('battle');
  const [isFoodMenuOpen, setIsFoodMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<{ itemId: string; rect: DOMRect } | null>(null);

  // Filter food from inventory
  const availableFood = state.inventory.filter(stack => {
      const item = ITEMS[stack.itemId];
      return item && item.type === ItemType.Consumable;
  });

  return (
    <div className="p-6 h-full flex flex-col relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
           <h2 className="text-2xl font-bold text-white flex items-center gap-3">
             <Icon name="Swords" size={32} className="text-red-500" />
             <span className="text-red-100">{TRANSLATIONS.exploration[lang]}</span>
           </h2>
           
           <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700 items-center">
              <button 
                onClick={() => setTab('battle')}
                className={`px-3 py-1 rounded text-sm font-bold transition-all ${tab === 'battle' ? 'bg-red-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {TRANSLATIONS.battle[lang]}
              </button>
              <button 
                onClick={() => setTab('talents')}
                className={`px-3 py-1 rounded text-sm font-bold transition-all flex items-center gap-1 ${tab === 'talents' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
              >
                {TRANSLATIONS.talents[lang]}
                {state.skills.combat.points && state.skills.combat.points > 0 && (
                   <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                )}
              </button>

              {/* Food Selector */}
              <div className="relative ml-2 pl-2 border-l border-slate-700">
                   <button 
                     onClick={() => setIsFoodMenuOpen(!isFoodMenuOpen)}
                     className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 px-3 py-1 rounded-md transition-colors h-7"
                   >
                       <Utensils size={12} className="text-orange-400" />
                       <span className="text-xs font-bold text-slate-200 truncate max-w-[80px]">
                           {state.selectedFoodId ? (TRANSLATIONS[state.selectedFoodId]?.[lang] || state.selectedFoodId) : TRANSLATIONS.none[lang]}
                       </span>
                   </button>
                   
                   {isFoodMenuOpen && (
                       <div className="absolute top-full left-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl z-50 p-2 max-h-60 overflow-y-auto">
                           <div className="text-[10px] text-slate-500 uppercase mb-2 px-2">{TRANSLATIONS.auto_eat[lang]}</div>
                           <button 
                               onClick={() => { onSelectFood(''); setIsFoodMenuOpen(false); }}
                               className="w-full text-left px-2 py-1.5 rounded hover:bg-slate-800 text-xs text-slate-400 mb-1"
                           >
                               {TRANSLATIONS.none[lang]}
                           </button>
                           {availableFood.map(stack => {
                               const item = ITEMS[stack.itemId];
                               return (
                                   <button 
                                       key={stack.itemId}
                                       onClick={() => { onSelectFood(stack.itemId); setIsFoodMenuOpen(false); }}
                                       className={`w-full flex items-center justify-between px-2 py-1.5 rounded hover:bg-slate-800 mb-1 ${state.selectedFoodId === stack.itemId ? 'bg-slate-800' : ''}`}
                                   >
                                       <div className="flex items-center gap-2">
                                           <Icon name={item.icon} size={14} />
                                           <span className="text-xs text-slate-200">{TRANSLATIONS[item.id]?.[lang] || item.id}</span>
                                       </div>
                                       <span className="text-xs font-mono text-slate-500">x{stack.count}</span>
                                   </button>
                               );
                           })}
                           {availableFood.length === 0 && (
                               <div className="text-xs text-slate-600 text-center py-2">{TRANSLATIONS.no_food[lang]}</div>
                           )}
                       </div>
                   )}
              </div>
           </div>
        </div>

        {combat.isActive && (
           <button 
             onClick={onStopCombat}
             className="px-4 py-2 bg-red-900/50 hover:bg-red-800 border border-red-600 text-red-200 rounded-lg text-sm font-bold transition-colors"
           >
             {TRANSLATIONS.stop[lang]}
           </button>
        )}
      </div>

      {tab === 'talents' ? (
        <UpgradeTree state={state} lang={lang} onUnlock={onUnlockUpgrade} />
      ) : (
        <>
          {/* Battle Arena */}
          <div className="flex-1 bg-slate-900/80 rounded-2xl border border-slate-800 relative overflow-hidden flex flex-col p-6">
            
            {/* Resting Overlay */}
            {combat.isResting && (
                <div className="absolute inset-0 z-20 bg-black/70 flex flex-col items-center justify-center backdrop-blur-sm animate-in fade-in duration-500">
                    <BedDouble size={64} className="text-blue-400 animate-bounce mb-4" />
                    <h3 className="text-2xl font-bold text-blue-200">{TRANSLATIONS.resting[lang]}</h3>
                    <p className="text-blue-400/80">{TRANSLATIONS.resting_desc[lang]}</p>
                    <div className="w-64 h-2 bg-slate-800 rounded-full mt-4 overflow-hidden">
                        <div 
                           className="h-full bg-blue-500 transition-all duration-300"
                           style={{ width: `${(combat.currentPlayerHp / combat.maxPlayerHp) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Battle Scene */}
            {combat.isActive && combat.enemyId ? (
              <div className="flex flex-col items-center justify-center flex-1 space-y-8">
                
                {/* Enemy Status */}
                {(() => {
                   const enemyDef = ENEMIES.find(e => e.id === combat.enemyId);
                   if(!enemyDef) return null;
                   return (
                      <div className="w-full max-w-md animate-in fade-in slide-in-from-top-4 duration-500">
                         <div className="flex justify-between items-end mb-2">
                            <div className="flex items-center gap-2">
                               <div className="p-2 bg-red-950 rounded-lg border border-red-800">
                                 <Skull size={24} className="text-red-500" />
                               </div>
                               <div>
                                  <div className="font-bold text-lg text-red-200">{TRANSLATIONS[enemyDef.nameKey]?.[lang] || enemyDef.nameKey}</div>
                                  <div className="text-xs text-red-400">{TRANSLATIONS.level_short[lang]} {enemyDef.level}</div>
                               </div>
                            </div>
                            <div className="font-mono font-bold text-red-300">
                               {combat.currentEnemyHp} / {enemyDef.hp}
                            </div>
                         </div>
                         {/* HP Bar */}
                         <div className="h-4 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mb-1">
                            <div 
                               className="h-full bg-red-600 transition-all duration-300"
                               style={{ width: `${(combat.currentEnemyHp / enemyDef.hp) * 100}%` }}
                            />
                         </div>
                         {/* Action Bar */}
                         <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden opacity-80">
                            <div 
                               className="h-full bg-yellow-400 transition-all duration-100 ease-linear"
                               style={{ width: `${combat.enemyAction}%` }}
                            />
                         </div>
                      </div>
                   );
                })()}

                {/* VS Badge */}
                <div className="text-4xl font-black text-slate-800 select-none">VS</div>

                {/* Player Status */}
                <div className="w-full max-w-md">
                   {/* Action Bar */}
                   <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden mb-1 opacity-80">
                       <div 
                          className="h-full bg-yellow-400 transition-all duration-100 ease-linear"
                          style={{ width: `${combat.playerAction}%` }}
                       />
                   </div>
                   {/* HP Bar */}
                   <div className="h-4 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mb-2 relative">
                      <div 
                         className="h-full bg-green-500 transition-all duration-300"
                         style={{ width: `${(combat.currentPlayerHp / combat.maxPlayerHp) * 100}%` }}
                      />
                   </div>
                   <div className="flex justify-between items-start">
                      <div className="font-mono font-bold text-green-400">
                         {Math.floor(combat.currentPlayerHp)} / {combat.maxPlayerHp}
                      </div>
                      <div className="flex items-center gap-2 text-right">
                         <div>
                            <div className="font-bold text-lg text-green-200">{TRANSLATIONS.you[lang]}</div>
                         </div>
                         <div className="p-2 bg-green-950 rounded-lg border border-green-800">
                           <Icon name="User" size={24} className="text-green-500" />
                         </div>
                      </div>
                   </div>
                </div>
                
                <div className="text-xs text-slate-500 animate-pulse">{TRANSLATIONS.fighting[lang]}</div>

              </div>
            ) : (
              /* Level Select */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full h-full content-start overflow-y-auto pb-4">
                 {ENEMIES.map(enemy => (
                    <div
                      key={enemy.id}
                      className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-col justify-between group hover:border-slate-500 transition-colors"
                    >
                      <div>
                          <div className="flex justify-between items-start mb-2">
                             <div className="p-3 bg-slate-900 rounded-lg border border-slate-800">
                                <Skull className="text-slate-400 group-hover:text-red-500 transition-colors" />
                             </div>
                             <span className="text-xs font-bold bg-slate-950 text-slate-400 px-2 py-1 rounded">{TRANSLATIONS.level_short[lang]} {enemy.level}</span>
                          </div>
                          
                          <h3 className="font-bold text-lg text-slate-200 mb-1">
                              {TRANSLATIONS[enemy.nameKey]?.[lang] || enemy.nameKey}
                          </h3>
                          <div className="text-xs text-slate-500 flex gap-2 mb-3">
                             <span className="flex items-center gap-1"><Heart size={10} /> {enemy.hp}</span>
                             <span className="flex items-center gap-1"><Sword size={10} /> {enemy.atk}</span>
                             <span className="flex items-center gap-1"><Shield size={10} /> {enemy.def}</span>
                          </div>
                          
                          <div className="pt-2 border-t border-slate-700/50 mb-4">
                             <div className="text-[10px] text-slate-400 uppercase mb-1">{TRANSLATIONS.potential_loot[lang]}</div>
                             <div className="flex gap-2 flex-wrap">
                                {enemy.lootTable.map((loot, idx) => (
                                   <div 
                                      key={idx} 
                                      className="bg-slate-950 p-1 rounded border border-slate-800 cursor-help hover:border-blue-500 transition-colors"
                                      onMouseEnter={(e) => setHoveredItem({ itemId: loot.itemId, rect: e.currentTarget.getBoundingClientRect() })}
                                      onMouseLeave={() => setHoveredItem(null)}
                                      onClick={(e) => {
                                          // Toggle tooltip on mobile tap
                                          e.stopPropagation();
                                          setHoveredItem({ itemId: loot.itemId, rect: e.currentTarget.getBoundingClientRect() })
                                      }}
                                   >
                                      <Icon name={ITEMS[loot.itemId]?.icon || 'CircleHelp'} size={14} className="text-slate-300" />
                                   </div>
                                ))}
                             </div>
                          </div>
                      </div>

                      <button
                          onClick={() => onStartCombat(enemy.id)}
                          className="w-full bg-red-900/80 hover:bg-red-700 text-red-100 font-bold py-2 rounded-lg transition-all active:scale-95 border border-red-800 hover:border-red-500 flex items-center justify-center gap-2"
                      >
                          <Sword size={16} />
                          {TRANSLATIONS.start[lang]}
                      </button>
                    </div>
                 ))}
              </div>
            )}
          </div>

          {/* Battle Log */}
          <div className="mt-4 h-32 bg-black/40 rounded-xl p-3 font-mono text-xs overflow-y-auto border border-slate-800 shadow-inner">
             {combat.log.length === 0 ? (
                <div className="text-slate-600 italic">{TRANSLATIONS.log_empty[lang]}</div>
             ) : (
                combat.log.slice().reverse().map((entry, idx) => (
                   <div key={idx} className="mb-1 border-b border-slate-800/50 pb-1 last:border-0 text-slate-300">
                      <span className="text-slate-600">[{new Date().toLocaleTimeString()}]</span> {entry}
                   </div>
                ))
             )}
          </div>
        </>
      )}

      {hoveredItem && (
         <Tooltip 
           item={ITEMS[hoveredItem.itemId]} 
           level={0}
           rect={hoveredItem.rect} 
           lang={lang} 
         />
      )}
    </div>
  );
};

export default CombatPanel;
