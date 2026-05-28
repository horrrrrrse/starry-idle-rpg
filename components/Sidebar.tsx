

import React, { useState } from 'react';
import { GameState, SkillType, Language, SkillState } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Pickaxe, Axe, Sprout, Sword, Hammer, UtensilsCrossed, Anvil, BrickWall, Fish, Save, Trophy } from 'lucide-react';
import AchievementsModal from './AchievementsModal';

interface SidebarProps {
  state: GameState;
  lang: Language;
  onSelectSkill: (skill: SkillType) => void;
  selectedSkill: SkillType | null;
}

const SKILL_ICONS: Record<SkillType, React.ElementType> = {
  [SkillType.Smithing]: Anvil,
  [SkillType.Construction]: BrickWall,
  [SkillType.Gathering]: Pickaxe,
  [SkillType.Woodcutting]: Axe,
  [SkillType.Farming]: Sprout,
  [SkillType.Combat]: Sword,
  [SkillType.Crafting]: Hammer,
  [SkillType.Cooking]: UtensilsCrossed,
  [SkillType.Fishing]: Fish,
};

const Sidebar: React.FC<SidebarProps> = ({ state, lang, onSelectSkill, selectedSkill }) => {
  const [showSaved, setShowSaved] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);

  const handleManualSave = () => {
      // Force a save to local storage
      const savedState = { ...state, lastSaveTime: Date.now() };
      localStorage.setItem('starry_rpg_save', JSON.stringify(savedState));
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
  };

  const unlockedCount = state.unlockedAchievements ? state.unlockedAchievements.length : 0;

  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 p-4 overflow-y-auto">
      <div className="mb-6 flex items-center justify-center">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          {TRANSLATIONS.gameTitle[lang]}
        </h1>
      </div>

      <div className="space-y-3 mb-auto">
        {Object.entries(state.skills).map(([key, skillData]) => {
          const skillType = key as SkillType;
          const skill = skillData as SkillState;
          const SkillIcon = SKILL_ICONS[skillType] || Anvil;
          const isActive = selectedSkill === skillType;
          
          return (
            <button
              key={key}
              onClick={() => onSelectSkill(skillType)}
              className={`w-full text-left p-3 rounded-lg transition-all duration-200 border ${
                isActive 
                  ? 'bg-blue-900/40 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                  : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-md ${isActive ? 'bg-blue-600' : 'bg-slate-700'}`}>
                     <SkillIcon size={16} />
                  </div>
                  <span className="font-medium text-slate-200">
                    {TRANSLATIONS[skillType]?.[lang] || skillType}
                  </span>
                </div>
                <span className="text-sm font-bold text-yellow-500">
                  {skill.level}
                </span>
              </div>
              
              {/* XP Bar */}
              <div className="relative w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                  style={{ width: `${(skill.xp / skill.maxXp) * 100}%` }}
                />
              </div>
              <div className="text-[10px] text-right text-slate-400 mt-1">
                {Math.floor(skill.xp)} / {Math.floor(skill.maxXp)} XP
              </div>
            </button>
          );
        })}
      </div>

      {/* Achievements Button */}
      <button 
        onClick={() => setShowAchievements(true)}
        className="mt-4 w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 border border-slate-700 rounded-lg text-slate-300 transition-all group"
      >
          <div className="flex items-center gap-2">
             <Trophy size={16} className="text-yellow-500 group-hover:scale-110 transition-transform" />
             <span className="text-xs font-bold uppercase">{TRANSLATIONS.achievements[lang]}</span>
          </div>
          {unlockedCount > 0 && (
              <span className="text-xs font-mono font-bold bg-slate-950 px-2 py-0.5 rounded text-yellow-500 border border-slate-800">
                  {unlockedCount}
              </span>
          )}
      </button>

      {/* Manual Save Button for Mobile Confidence */}
      <button 
        onClick={handleManualSave}
        className="mt-3 w-full flex items-center justify-center gap-2 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-400 transition-all"
      >
          {showSaved ? (
              <span className="text-green-400 font-bold animate-pulse">Saved!</span>
          ) : (
              <>
                <Save size={16} />
                <span className="text-xs font-bold uppercase">Save Game</span>
              </>
          )}
      </button>

      {showAchievements && (
          <AchievementsModal state={state} lang={lang} onClose={() => setShowAchievements(false)} />
      )}
    </div>
  );
};

export default Sidebar;
