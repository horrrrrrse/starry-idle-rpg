
import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS, ITEMS } from '../constants';
import Icon from './Icon';

interface OfflineGains {
  xp: Record<string, number>;
  items: Record<string, number>;
  seconds: number;
}

interface OfflineModalProps {
  gains: OfflineGains | null;
  lang: Language;
  onClose: () => void;
}

const OfflineModal: React.FC<OfflineModalProps> = ({ gains, lang, onClose }) => {
  if (!gains) return null;

  const formatDuration = (seconds: number) => {
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = Math.floor(seconds % 60);
      if (h > 0) return `${h}h ${m}m`;
      if (m > 0) return `${m}m ${s}s`;
      return `${s}s`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-md w-full shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-blue-900/30 p-4 border-b border-slate-800">
           <h2 className="text-xl font-bold text-blue-200 flex items-center gap-2">
             <Icon name="Moon" className="text-blue-400" />
             {TRANSLATIONS.offlineGains[lang]}
           </h2>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-slate-400">
             {TRANSLATIONS.welcomeBack[lang]} <span className="text-white font-mono font-bold ml-1">{formatDuration(gains.seconds)}</span>
          </p>

          {/* XP Gains */}
          {Object.keys(gains.xp).length > 0 && (
             <div className="bg-slate-950/50 rounded p-3 border border-slate-800/50">
               <h3 className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{TRANSLATIONS.experience[lang]}</h3>
               {Object.entries(gains.xp).map(([skill, amount]) => (
                 <div key={skill} className="flex justify-between text-sm mb-1 last:mb-0">
                   <span className="capitalize text-slate-300">{TRANSLATIONS[skill]?.[lang] || skill}</span>
                   <span className="text-green-400 font-mono">+{Math.floor(amount as number)} XP</span>
                 </div>
               ))}
             </div>
          )}

          {/* Item Gains */}
          {Object.keys(gains.items).length > 0 && (
             <div className="bg-slate-950/50 rounded p-3 border border-slate-800/50">
               <h3 className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">{TRANSLATIONS.items[lang]}</h3>
               <div className="grid grid-cols-4 gap-2">
                 {Object.entries(gains.items).map(([itemId, amount]) => (
                   <div key={itemId} className="flex flex-col items-center bg-slate-800 p-2 rounded border border-slate-700 relative">
                      <Icon name={ITEMS[itemId]?.icon || 'Box'} size={20} className="mb-1 text-slate-300" />
                      <span className="text-xs font-bold text-white">+{Math.floor(amount as number)}</span>
                   </div>
                 ))}
               </div>
             </div>
          )}
          
          {Object.keys(gains.xp).length === 0 && Object.keys(gains.items).length === 0 && (
            <p className="text-center text-slate-500 italic py-4">{TRANSLATIONS.no_progress[lang]}</p>
          )}

        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <button 
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-all active:scale-95 shadow-lg shadow-blue-900/20"
          >
            {TRANSLATIONS.claim_rewards[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfflineModal;
