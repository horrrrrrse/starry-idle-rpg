
import React from 'react';
import { Item, ItemType, Language } from '../types';
import { getEnhanceMultiplier } from '../constants';
import { TRANSLATIONS } from '../data/translations';

interface TooltipProps {
    item: Item;
    level: number;
    rect: DOMRect;
    lang: Language;
}

const Tooltip: React.FC<TooltipProps> = ({ item, level, rect, lang }) => {
    if (!item) return null;

    const isConsumable = item.type === ItemType.Consumable;
    const isEquippable = item.type === ItemType.Equipment;
    const multiplier = isEquippable ? getEnhanceMultiplier(level) : 1;

    // Text Logic
    const typeDescKey = `type_desc_${item.type}`;
    const description = TRANSLATIONS[`desc_${item.id}`]?.[lang] || TRANSLATIONS[typeDescKey]?.[lang];
    const name = TRANSLATIONS[item.id]?.[lang] || item.id;

    // Position Logic
    const width = 240;
    const gap = 10;

    // Default: Left of item
    let left = rect.left - width - gap;
    let top = rect.top;

    // If item is too far left
    if (left < 10) {
        left = rect.right + gap;
    }

    // Vertical boundary check
    if (top + 200 > window.innerHeight) {
        top = Math.max(10, window.innerHeight - 200 - 10);
    }

    const style: React.CSSProperties = {
        position: 'fixed',
        zIndex: 100,
        top: top,
        left: left,
        width: width,
    };

    const getEnhancedVal = (val?: number) => val ? Math.floor(val * multiplier) : 0;

    const stats = item.stats;

    return (
        <div style={style} className="bg-slate-950/95 border border-slate-600 rounded-lg shadow-2xl p-3 pointer-events-none backdrop-blur-sm text-left">
            <div className="border-b border-slate-700/50 pb-2 mb-2">
                <div className="flex justify-between items-start">
                    <p className="font-bold text-base text-blue-400 leading-tight">
                        {name} {level > 0 && <span className="text-green-400">+{level}</span>}
                    </p>
                </div>
                <p className="text-[10px] text-slate-500 uppercase font-mono mt-0.5 tracking-wide">{item.type} {item.slot ? `• ${item.slot}` : ''}</p>
            </div>

            {description && (
                <div className="mb-3 p-2 bg-slate-900/40 rounded border border-slate-800/50">
                    <p className="text-xs text-slate-300 leading-relaxed font-medium">
                        {description}
                    </p>
                </div>
            )}

            {stats && (
                <div className="space-y-1 mb-2 bg-slate-900/50 p-2 rounded">
                    {stats.atk && (
                        <p className="text-xs text-red-400 flex justify-between">
                            <span>{TRANSLATIONS.atk[lang]} +{getEnhancedVal(stats.atk)}</span>
                            {level > 0 && <span className="text-[10px] text-slate-500 line-through">{stats.atk}</span>}
                        </p>
                    )}
                    {stats.def && (
                        <p className="text-xs text-blue-400 flex justify-between">
                            <span>{TRANSLATIONS.def[lang]} +{getEnhancedVal(stats.def)}</span>
                            {level > 0 && <span className="text-[10px] text-slate-500 line-through">{stats.def}</span>}
                        </p>
                    )}
                    {stats.atkSpd && (
                        <p className="text-xs text-yellow-400">{TRANSLATIONS.atkSpd[lang]} {stats.atkSpd > 0 ? '+' : ''}{getEnhancedVal(stats.atkSpd)}</p>
                    )}
                    {stats.hp && (
                        <p className="text-xs text-green-400 flex justify-between">
                            <span>{TRANSLATIONS.hp[lang]} +{isConsumable ? stats.hp : getEnhancedVal(stats.hp)}</span>
                            {!isConsumable && level > 0 && <span className="text-[10px] text-slate-500 line-through">{stats.hp}</span>}
                        </p>
                    )}
                    {stats.speed && <p className="text-xs text-teal-400">{TRANSLATIONS.globalSpd[lang]} +{getEnhancedVal(stats.speed)}</p>}
                    
                    {/* Specific Efficiencies */}
                    {stats.miningSpeed && <p className="text-xs text-orange-300">{TRANSLATIONS.miningSpeed[lang]} +{getEnhancedVal(stats.miningSpeed)}%</p>}
                    {stats.woodSpeed && <p className="text-xs text-emerald-300">{TRANSLATIONS.woodSpeed[lang]} +{getEnhancedVal(stats.woodSpeed)}%</p>}
                    {stats.farmSpeed && <p className="text-xs text-yellow-300">{TRANSLATIONS.farmSpeed[lang]} +{getEnhancedVal(stats.farmSpeed)}%</p>}
                    {stats.cookingSpeed && <p className="text-xs text-red-300">{TRANSLATIONS.cookingSpeed[lang]} +{getEnhancedVal(stats.cookingSpeed)}%</p>}
                    {stats.constructSpeed && <p className="text-xs text-blue-300">{TRANSLATIONS.constructSpeed[lang]} +{getEnhancedVal(stats.constructSpeed)}%</p>}
                    {stats.craftSpeed && <p className="text-xs text-gray-300">{TRANSLATIONS.craftSpeed[lang]} +{getEnhancedVal(stats.craftSpeed)}%</p>}
                    {stats.smithingSpeed && <p className="text-xs text-indigo-300">{TRANSLATIONS.smithingSpeed[lang]} +{getEnhancedVal(stats.smithingSpeed)}%</p>}
                    
                    {stats.critChance && <p className="text-xs text-purple-400">{TRANSLATIONS.critChance[lang]} +{stats.critChance}%</p>}
                    {stats.critDmg && <p className="text-xs text-purple-400">{TRANSLATIONS.critDmg[lang]} +{getEnhancedVal(stats.critDmg)}%</p>}
                    {stats.lifesteal && <p className="text-xs text-red-500">{TRANSLATIONS.lifesteal[lang]} +{getEnhancedVal(stats.lifesteal)}</p>}
                    {stats.thorns && <p className="text-xs text-amber-500">{TRANSLATIONS.thorns[lang]} +{getEnhancedVal(stats.thorns)}</p>}
                    {stats.resourceSave && <p className="text-xs text-green-300">{TRANSLATIONS.resourceSave[lang]} +{stats.resourceSave}%</p>}
                    {stats.prodEfficiency && <p className="text-xs text-emerald-400">{TRANSLATIONS.prodEfficiency[lang]} +{getEnhancedVal(stats.prodEfficiency)}%</p>}
                    {stats.enhanceChance && <p className="text-xs text-indigo-400">{TRANSLATIONS.enhanceChance[lang]} +{getEnhancedVal(stats.enhanceChance)}%</p>}
                    {stats.xpBonus && <p className="text-xs text-cyan-400">{TRANSLATIONS.xpBonus[lang]} +{stats.xpBonus}%</p>}
                </div>
            )}

            <div className="mt-2 pt-2 border-t border-slate-700/50 flex flex-col gap-1 text-[10px]">
                <div className="flex justify-between items-center">
                    <span className="text-yellow-600 font-mono">{TRANSLATIONS.val[lang]}: {item.value}</span>
                    {isEquippable && <span className="text-green-500 uppercase font-bold tracking-wider">{TRANSLATIONS.equip[lang]}</span>}
                    {isConsumable && <span className="text-green-500 uppercase font-bold tracking-wider">{TRANSLATIONS.auto_use[lang]}</span>}
                </div>
                <div className="text-slate-500 italic text-[9px] text-right">
                    <div>{TRANSLATIONS.sell_one[lang]}</div>
                    <div className="text-xs opacity-70 mt-0.5">{TRANSLATIONS.sell_all[lang]}</div>
                </div>
            </div>
        </div>
    );
};

export default Tooltip;
