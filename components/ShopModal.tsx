
import React from 'react';
import { Language } from '../types';
import { ITEMS, SHOP_ITEMS } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';

interface ShopModalProps {
  wallet: { gold: number; gems: number };
  lang: Language;
  onClose: () => void;
  onBuy: (itemId: string, price: number) => void;
}

const ShopModal: React.FC<ShopModalProps> = ({ wallet, lang, onClose, onBuy }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
           <h2 className="text-xl font-bold text-yellow-500 flex items-center gap-2">
             <Icon name="Store" className="text-yellow-400" />
             {TRANSLATIONS.shop[lang]}
           </h2>
           <button onClick={onClose} className="text-slate-500 hover:text-slate-300">
             <Icon name="X" />
           </button>
        </div>
        
        <div className="p-4 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-3">
          {SHOP_ITEMS.map((shopItem) => {
             const itemDef = ITEMS[shopItem.itemId];
             if (!itemDef) return null;
             
             const canAfford = wallet.gold >= shopItem.price;

             return (
               <div key={shopItem.itemId} className="flex items-center justify-between bg-slate-800 p-3 rounded-lg border border-slate-700 hover:border-slate-500 transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="p-2 bg-slate-900 rounded border border-slate-800">
                        <Icon name={itemDef.icon} size={24} className="text-slate-300" />
                     </div>
                     <div>
                        <div className="font-bold text-slate-200">{TRANSLATIONS[itemDef.id]?.[lang] || itemDef.id}</div>
                        <div className="text-xs text-yellow-500 flex items-center gap-1">
                           <Icon name="Coins" size={10} />
                           {shopItem.price}
                        </div>
                     </div>
                  </div>
                  <button 
                    onClick={() => onBuy(shopItem.itemId, shopItem.price)}
                    disabled={!canAfford}
                    className={`px-3 py-1.5 rounded text-sm font-bold transition-all ${
                       canAfford 
                       ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20' 
                       : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? TRANSLATIONS.buy[lang] : TRANSLATIONS.cant_afford[lang]}
                  </button>
               </div>
             );
          })}
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-between items-center">
          <div className="text-slate-400 text-sm">
             {TRANSLATIONS.your_gold[lang]}: <span className="text-yellow-500 font-mono font-bold">{wallet.gold}</span>
          </div>
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded transition-colors"
          >
            {TRANSLATIONS.close[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopModal;
