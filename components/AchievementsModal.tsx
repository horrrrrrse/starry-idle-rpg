
import React, { useState } from 'react';
import { GameState, Language, Achievement } from '../types';
import { ACHIEVEMENTS } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';

interface AchievementsModalProps {
  state: GameState;
  lang: Language;
  onClose: () => void;
}

const AchievementsModal: React.FC<AchievementsModalProps> = ({ state, lang, onClose }) => {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const unlockedSet = new Set(state.unlockedAchievements);

  // Helper to resolve title/desc
  const getText = (ach: Achievement, type: 'title' | 'desc') => {
      // Split ID to get parts for params
      // IDs follow patterns like: ach_skill_mining_10, ach_hunter_slime_50
      const parts = ach.id.split('_');
      // ach, category, ...args
      const category = parts[1]; // skill, wealth, slayer, hunter, crafter, gatherer, enhance, time, collector
      
      let key = `ach_${category}_${type}`;
      let params: string[] = [];

      if (category === 'skill') {
          // ach_skill_mining_10 -> mining, 10
          // But skill enum values might differ from ID parts if not careful.
          // In data/achievements.ts we used: ach_skill_${skill}_${level}
          // e.g. ach_skill_woodcutting_10
          const skill = parts[2];
          const level = parts[3];
          params = [TRANSLATIONS[skill]?.[lang] || skill, level];
      } else if (category === 'hunter') {
          // ach_hunter_slime_50
          const enemy = parts[2];
          const count = parts[3];
          const enemyName = TRANSLATIONS[enemy]?.[lang] || enemy;
          params = [count, enemyName];
      } else if (category === 'enhance') {
          // ach_enhance_5
          const level = parts[2];
          params = [level];
      } else if (category === 'wealth' || category === 'slayer' || category === 'crafter' || category === 'gatherer' || category === 'time' || category === 'collector') {
          // These rely on progress.max from getProgress usually being the parameter
          const progress = ach.getProgress ? ach.getProgress(state) : { max: 0 };
          params = [progress.max.toString()];
      }

      let tmpl = TRANSLATIONS[key]?.[lang] || ach.id;
      params.forEach((p, i) => {
          tmpl = tmpl.replace(`{${i}}`, p);
      });
      return tmpl;
  };

  const filtered = ACHIEVEMENTS.filter(ach => {
      if (filter === 'unlocked') return unlockedSet.has(ach.id);
      if (filter === 'locked') return !unlockedSet.has(ach.id);
      return true;
  });

  const totalUnlocked = ACHIEVEMENTS.filter(a => unlockedSet.has(a.id)).length;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
           <div className="flex items-center gap-3">
               <h2 className="text-xl font-bold text-yellow-500 flex items-center gap-2">
                 <Icon name="Trophy" className="text-yellow-400" />
                 {TRANSLATIONS.achievements[lang]}
               </h2>
               <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                   {totalUnlocked} / {ACHIEVEMENTS.length}
               </span>
           </div>
           <button onClick={onClose} className="text-slate-500 hover:text-slate-300">
             <Icon name="X" />
           </button>
        </div>
        
        {/* Filters */}
        <div className="flex p-2 bg-slate-900 border-b border-slate-800 gap-2">
            {(['all', 'unlocked', 'locked'] as const).map(f => (
                <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
                >
                    {TRANSLATIONS[`ach_filter_${f}`]?.[lang] || f}
                </button>
            ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-slate-900/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filtered.map(ach => {
                    const isUnlocked = unlockedSet.has(ach.id);
                    const progress = ach.getProgress ? ach.getProgress(state) : { current: 0, max: 1 };
                    const percent = Math.min(100, Math.floor((progress.current / progress.max) * 100));
                    
                    return (
                        <div 
                            key={ach.id} 
                            className={`relative p-3 rounded-xl border flex items-center gap-4 overflow-hidden transition-all ${
                                isUnlocked 
                                ? 'bg-slate-800 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.1)]' 
                                : 'bg-slate-900/50 border-slate-800 opacity-80'
                            }`}
                        >
                            <div className={`p-3 rounded-full border-2 shrink-0 ${isUnlocked ? 'bg-yellow-500/10 border-yellow-500 text-yellow-400' : 'bg-slate-800 border-slate-700 text-slate-600'}`}>
                                <Icon name={ach.icon} size={24} />
                            </div>
                            
                            <div className="flex-1 min-w-0">
                                <h4 className={`font-bold text-sm truncate ${isUnlocked ? 'text-white' : 'text-slate-400'}`}>
                                    {getText(ach, 'title')}
                                </h4>
                                <p className="text-xs text-slate-500 truncate mb-2">
                                    {getText(ach, 'desc')}
                                </p>
                                
                                {/* Progress Bar */}
                                {!isUnlocked && (
                                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                        <div 
                                            className="h-full bg-blue-600 transition-all duration-500"
                                            style={{ width: `${percent}%` }}
                                        />
                                    </div>
                                )}
                                {!isUnlocked && (
                                    <div className="text-[10px] text-slate-600 mt-1 text-right font-mono">
                                        {Math.floor(progress.current)} / {progress.max}
                                    </div>
                                )}
                                {isUnlocked && (
                                    <div className="text-[10px] text-green-400 font-bold flex items-center gap-1">
                                        <Icon name="Check" size={10} /> {TRANSLATIONS.ach_completed[lang]}
                                    </div>
                                )}
                            </div>

                            {/* Reward Badge */}
                            <div className="flex flex-col items-end gap-1 shrink-0">
                                {ach.reward.gems && (
                                    <span className={`text-xs font-bold font-mono px-2 py-1 rounded border flex items-center gap-1 ${isUnlocked ? 'bg-purple-900/30 border-purple-500/50 text-purple-300' : 'bg-slate-950 border-slate-800 text-slate-600'}`}>
                                        <Icon name="Hexagon" size={10} /> +{ach.reward.gems}
                                    </span>
                                )}
                                {ach.reward.gold && (
                                    <span className={`text-xs font-bold font-mono px-2 py-1 rounded border flex items-center gap-1 ${isUnlocked ? 'bg-yellow-900/30 border-yellow-500/50 text-yellow-300' : 'bg-slate-950 border-slate-800 text-slate-600'}`}>
                                        <Icon name="Coins" size={10} /> +{ach.reward.gold}
                                    </span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsModal;
