import React, { useState } from 'react';
import { GameState, Language, EquipmentSlot, ItemType, ItemStats } from '../types';
import { ITEMS } from '../data/items';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';
import ShopModal from './ShopModal';
import Tooltip from './Tooltip';
import { Coins, Hexagon, Shield, Sword, Heart, Zap, Sparkles, Activity, Crosshair, Droplet, Sprout, Recycle, Timer, Target, ShoppingBag, Hammer, Move, ChevronDown, ChevronUp } from 'lucide-react';

interface InventoryProps {
  state: GameState;
  lang: Language;
  playerStats: ItemStats;
  onEquip: (itemId: string) => void;
  onUnequip: (slot: EquipmentSlot) => void;
  onSell: (itemId: string, amount?: number) => void;
  onBuy: (itemId: string, price: number) => void;
  onEnhance: (itemId: string) => void;
  onToggleLanguage: () => void;
}

const SLOT_ICONS: Record<EquipmentSlot, string> = {
  [EquipmentSlot.Head]: 'HardHat',
  [EquipmentSlot.Body]: 'Shirt',
  [EquipmentSlot.Legs]: 'Footprints',
  [EquipmentSlot.MainHand]: 'Sword',
  [EquipmentSlot.OffHand]: 'Shield',
  [EquipmentSlot.Accessory]: 'Gem',
};

const Inventory: React.FC<InventoryProps> = ({ state, lang, playerStats, onEquip, onUnequip, onSell, onBuy, onEnhance, onToggleLanguage }) => {
  const [hoveredItem, setHoveredItem] = useState<{ itemId: string; rect: DOMRect } | null>(null);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [showMoreStats, setShowMoreStats] = useState(false);
  
  return (
    <div className="flex flex-col h-full bg-slate-900 border-l border-slate-800 relative">
      {/* 
          Mobile: Outer container scrolls (overflow-y-auto), inner sections stack naturally.
          Desktop: Outer container is hidden (overflow-hidden), inner sections handle their own scrolling/sizing.
      */}
      <div className="flex-1 flex flex-col h-full md:overflow-hidden overflow-y-auto scrollbar-hide">
        
        {/* Top Section (Wallet + Stats) */}
        <div className="shrink-0 p-4 pb-0 md:pb-0">
            {/* Wallet Header */}
            <div className="mb-4 bg-slate-950 rounded-lg p-3 border border-slate-800 shadow-md flex justify-between items-center">
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2 text-yellow-500">
                        <Coins size={18} />
                        <span className="font-mono font-bold">{state.wallet.gold}</span>
                    </div>
                    <div className="flex items-center gap-2 text-purple-400">
                        <Hexagon size={18} />
                        <span className="font-mono font-bold">{state.wallet.gems}</span>
                    </div>
                </div>
                <div className="flex gap-2">
                    {/* Language Toggle */}
                    <button 
                    onClick={onToggleLanguage}
                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors text-xs font-bold h-[34px] flex items-center justify-center min-w-[40px]"
                    title="Switch Language"
                    >
                    {lang === 'en' ? 'EN' : '中文'}
                    </button>
                    {/* Shop Button */}
                    <button 
                    onClick={() => setIsShopOpen(true)}
                    className="p-2 bg-blue-900/50 hover:bg-blue-800 text-blue-300 rounded-lg border border-blue-700 transition-colors"
                    title={TRANSLATIONS.shop[lang]}
                    >
                    <ShoppingBag size={18} />
                    </button>
                </div>
            </div>

            {isShopOpen && (
                <ShopModal 
                    wallet={state.wallet} 
                    lang={lang} 
                    onClose={() => setIsShopOpen(false)} 
                    onBuy={onBuy} 
                />
            )}

            {/* Equipment Panel */}
            <div className="mb-4 bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h3 className="text-sm font-bold text-slate-400 mb-3 flex items-center justify-between">
                    {TRANSLATIONS.stats[lang]}
                    <span className="text-xs font-normal text-slate-500">{TRANSLATIONS.click_to_unequip[lang]}</span>
                </h3>
                
                <div className="grid grid-cols-2 gap-2 mb-2">
                    <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_atk[lang]}>
                    <Sword size={16} className="text-red-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.atk[lang]}</span>
                        <span className="text-xs font-bold">{playerStats.atk}</span>
                    </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_def[lang]}>
                    <Shield size={16} className="text-blue-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.def[lang]}</span>
                        <span className="text-xs font-bold">{playerStats.def}</span>
                    </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_hp[lang]}>
                    <Heart size={16} className="text-green-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.hp[lang]}</span>
                        <span className="text-xs font-bold">{Math.floor(state.combat.currentPlayerHp)}/{playerStats.hp}</span>
                    </div>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_atkSpd[lang]}>
                    <Zap size={16} className="text-yellow-400" />
                    <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.atkSpd[lang]}</span>
                        <span className="text-xs font-bold">{playerStats.atkSpd}</span>
                    </div>
                    </div>
                </div>

                {/* Collapsible Stats */}
                {showMoreStats && (
                    <div className="grid grid-cols-2 gap-2 mb-2 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_critChance[lang]}>
                            <Crosshair size={16} className="text-purple-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.critChance[lang]}</span>
                                <span className="text-xs font-bold">{playerStats.critChance || 0}%</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_critDmg[lang]}>
                            <Target size={16} className="text-purple-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.critDmg[lang]}</span>
                                <span className="text-xs font-bold">{150 + (playerStats.critDmg || 0)}%</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.dodge[lang]}>
                            <Move size={16} className="text-cyan-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.dodge[lang]}</span>
                                <span className="text-xs font-bold">{playerStats.dodge || 0}%</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_hpRegen[lang]}>
                            <Activity size={16} className="text-pink-400" />
                            <div className="flex flex-col">
                                <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.hpRegen[lang]}</span>
                                <span className="text-xs font-bold">+{playerStats.hpRegen}/s</span>
                            </div>
                        </div>

                        {(playerStats.lifesteal || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_lifesteal[lang]}>
                                <Droplet size={16} className="text-red-500" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.lifesteal[lang]}</span>
                                    <span className="text-xs font-bold">{playerStats.lifesteal}</span>
                                </div>
                            </div>
                        )}
                        {(playerStats.thorns || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_thorns[lang]}>
                                <Sprout size={16} className="text-amber-500" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.thorns[lang]}</span>
                                    <span className="text-xs font-bold">{playerStats.thorns}</span>
                                </div>
                            </div>
                        )}
                        {(playerStats.prodEfficiency || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_prodEfficiency[lang]}>
                                <Timer size={16} className="text-emerald-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.prodEfficiency[lang]}</span>
                                    <span className="text-xs font-bold">{playerStats.prodEfficiency}%</span>
                                </div>
                            </div>
                        )}
                        {(playerStats.resourceSave || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_resourceSave[lang]}>
                                <Recycle size={16} className="text-green-300" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.resourceSave[lang]}</span>
                                    <span className="text-xs font-bold">{playerStats.resourceSave}%</span>
                                </div>
                            </div>
                        )}
                        {(playerStats.enhanceChance || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_enhanceChance[lang]}>
                                <Hammer size={16} className="text-indigo-400" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.enhanceChance[lang]}</span>
                                    <span className="text-xs font-bold">+{playerStats.enhanceChance}%</span>
                                </div>
                            </div>
                        )}
                        {(playerStats.luck || 0) > 0 && (
                            <div className="flex items-center gap-2 bg-slate-900 p-2 rounded" title={TRANSLATIONS.stat_desc_luck[lang]}>
                                <Sparkles size={16} className="text-amber-300" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-slate-500 uppercase">{TRANSLATIONS.luck[lang]}</span>
                                    <span className="text-xs font-bold">+{Math.round((playerStats.luck || 0) * 100)}%</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Toggle Button */}
                <button 
                    onClick={() => setShowMoreStats(!showMoreStats)}
                    className="w-full py-1 text-[10px] text-slate-500 hover:text-slate-300 flex items-center justify-center gap-1 uppercase tracking-wider mb-2 transition-colors"
                >
                    {showMoreStats ? (
                        <>
                        {TRANSLATIONS.show_less[lang]} <ChevronUp size={12} />
                        </>
                    ) : (
                        <>
                        {TRANSLATIONS.show_more[lang]} <ChevronDown size={12} />
                        </>
                    )}
                </button>

                <div className="grid grid-cols-3 gap-2">
                {[EquipmentSlot.Head, EquipmentSlot.Body, EquipmentSlot.Legs, EquipmentSlot.MainHand, EquipmentSlot.OffHand, EquipmentSlot.Accessory].map(slot => {
                    const itemId = state.equippedItems[slot];
                    const item = itemId ? ITEMS[itemId] : null;

                    return (
                    <div 
                        key={slot}
                        className="aspect-square bg-slate-900 border border-slate-700 rounded-lg relative hover:border-blue-500 transition-colors cursor-pointer group"
                        onClick={() => onUnequip(slot)}
                        onMouseEnter={(e) => item && setHoveredItem({ itemId: itemId!, rect: e.currentTarget.getBoundingClientRect() })}
                        onMouseLeave={() => setHoveredItem(null)}
                    >
                        {item ? (
                            <div className="w-full h-full flex items-center justify-center p-2">
                                <Icon name={item.icon} size={28} className="text-slate-200" />
                                <div className="absolute top-0.5 right-1 text-[10px] font-bold text-green-400 drop-shadow-md">
                                {state.itemLevels[itemId!] ? `+${state.itemLevels[itemId!]}` : ''}
                                </div>
                            </div>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center opacity-20">
                                <Icon name={SLOT_ICONS[slot]} size={24} />
                            </div>
                        )}
                    </div>
                    );
                })}
                </div>
            </div>
        </div>

        {/* Backpack Grid 
            On Desktop: this section scrolls independently (md:overflow-y-auto).
            On Mobile: this section expands naturally (flex-1) allowing the parent container to scroll.
        */}
        <div className="flex-1 min-h-0 p-4 pt-0 md:pt-4 md:overflow-y-auto bg-slate-900 md:bg-slate-800/30 md:rounded-xl md:border md:border-slate-800 md:mx-4 md:mb-4">
            <h3 className="text-sm font-bold text-slate-400 mb-3 sticky top-0 bg-slate-900 md:bg-transparent py-2 z-10">
                {TRANSLATIONS.inventory[lang]} ({state.inventory.length})
            </h3>
            
            <div className="grid grid-cols-4 gap-2 pb-4">
                {state.inventory.map((stack, index) => {
                const item = ITEMS[stack.itemId];
                if (!item) return null;
                
                return (
                    <div 
                        key={index} 
                        className="aspect-square bg-slate-900 border border-slate-700 rounded-lg relative hover:border-blue-500 transition-colors cursor-pointer group"
                        onMouseEnter={(e) => setHoveredItem({ itemId: stack.itemId, rect: e.currentTarget.getBoundingClientRect() })}
                        onMouseLeave={() => setHoveredItem(null)}
                        onClick={() => item.type === ItemType.Equipment && onEquip(stack.itemId)}
                        onContextMenu={(e) => {
                            e.preventDefault();
                            if (e.ctrlKey) {
                                onSell(stack.itemId, stack.count);
                            } else {
                                onSell(stack.itemId, 1);
                            }
                        }}
                    >
                        <div className="w-full h-full flex items-center justify-center p-2">
                            <Icon name={item.icon} size={24} className="text-slate-200" />
                            <span className="absolute bottom-0.5 right-1 text-xs font-mono font-bold text-slate-400">{stack.count}</span>
                        </div>
                    </div>
                );
                })}
                {/* Fillers */}
                {Array.from({ length: Math.max(0, 20 - state.inventory.length) }).map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square bg-slate-900/50 border border-slate-800 rounded-lg" />
                ))}
            </div>
            
            {/* Spacer for mobile bottom nav */}
            <div className="h-10 md:hidden" />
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

export default Inventory;