
import React, { useRef, useState } from 'react';
import { GameState, Language, CombatUpgrade } from '../types';
import { COMBAT_UPGRADES } from '../constants';
import { TRANSLATIONS } from '../data/translations';
import Icon from './Icon';

interface UpgradeTreeProps {
  state: GameState;
  lang: Language;
  onUnlock: (upgradeId: string) => void;
}

const UpgradeTree: React.FC<UpgradeTreeProps> = ({ state, lang, onUnlock }) => {
  const combatPoints = state.skills.combat.points || 0;
  
  // Calculate effective unlocked set (purchased + auto-unlocked)
  const getEffectiveUnlocked = () => {
      const unlocked = new Set([...(state.combatUpgrades || []), 'core']);
      let changed = true;
      // Iteratively check auto-unlocks until no new unlocks are added (handle chains if any)
      while (changed) {
          changed = false;
          COMBAT_UPGRADES.forEach(node => {
              if (node.autoUnlockReq && !unlocked.has(node.id)) {
                  const reqMet = node.autoUnlockReq.every(reqId => unlocked.has(reqId));
                  if (reqMet) {
                      unlocked.add(node.id);
                      changed = true;
                  }
              }
          });
      }
      return unlocked;
  };

  const unlocked = getEffectiveUnlocked();
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Pan state
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag if clicking the background
    setIsDragging(true);
    dragStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Events for Mobile Panning
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      const touch = e.touches[0];
      dragStart.current = { x: touch.clientX - offset.x, y: touch.clientY - offset.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setOffset({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y
    });
  };

  const getNodeStatus = (node: CombatUpgrade) => {
    if (unlocked.has(node.id)) return 'purchased';
    if (node.autoUnlockReq) return 'locked'; // Auto-unlocks are locked until reqs met
    if (node.parentIds && node.parentIds.length > 0) {
        const isParentUnlocked = node.parentIds.some(pid => unlocked.has(pid));
        if (!isParentUnlocked) return 'locked';
    }
    if (combatPoints >= node.cost) return 'available';
    return 'unavailable'; // Unlocked parent but not enough points
  };

  const getNodeColor = (node: CombatUpgrade, status: string) => {
      let baseColor = 'slate';
      if (node.category === 'offense') baseColor = 'red';
      else if (node.category === 'defense') baseColor = 'blue';
      else if (node.category === 'production') baseColor = 'emerald';
      else if (node.category === 'core') baseColor = 'amber';
      else if (node.category === 'special') baseColor = 'purple';

      if (status === 'purchased') {
          if (node.category === 'core') return { bg: 'bg-yellow-500', border: 'border-yellow-200', text: 'text-white' };
          if (node.category === 'special') return { bg: 'bg-purple-600', border: 'border-purple-300', text: 'text-white' };
          return { bg: `bg-${baseColor}-900`, border: `border-${baseColor}-500`, text: `text-${baseColor}-200` };
      }
      if (status === 'available') {
          return { bg: 'bg-slate-800', border: 'border-yellow-500', text: 'text-yellow-400' };
      }
      // Locked or Unavailable
      return { bg: 'bg-slate-900', border: 'border-slate-700', text: 'text-slate-600' };
  };

  const CX = 600;
  const CY = 600;

  const selectedNode = selectedNodeId ? COMBAT_UPGRADES.find(n => n.id === selectedNodeId) : null;

  return (
    <div className="flex flex-col h-full bg-slate-900/50 rounded-xl overflow-hidden p-0 md:p-6 relative select-none">
      
      {/* Header overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none">
        <div className="pointer-events-auto bg-slate-900/80 backdrop-blur rounded-lg p-2 border border-slate-700">
          <h3 className="text-lg font-bold text-slate-100">{TRANSLATIONS.talents[lang]}</h3>
          <p className="text-[10px] text-slate-400">{TRANSLATIONS.unlock_passive_desc[lang]}</p>
        </div>
        <div className="pointer-events-auto px-4 py-2 bg-blue-900/90 backdrop-blur rounded-lg border border-blue-700 flex items-center gap-2 shadow-lg">
           <span className="text-blue-300 font-bold text-lg">{combatPoints}</span>
           <span className="text-xs text-blue-400 uppercase tracking-wider">{TRANSLATIONS.points[lang]}</span>
        </div>
      </div>

      <div 
        className="flex-1 overflow-hidden relative cursor-grab active:cursor-grabbing bg-slate-950/30 md:rounded-lg md:border border-slate-800/50 shadow-inner touch-none"
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
      >
         {/* Container for the tree elements */}
         <div 
            className="absolute left-1/2 top-1/2 w-[1200px] h-[1200px]"
            style={{ 
               transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`
            }}
         >
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-slate-800/30 rounded-full pointer-events-none"></div>
            </div>

            {/* Connection Lines (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible">
               {COMBAT_UPGRADES.map(node => {
                  if (!node.parentIds || node.parentIds.length === 0) return null;
                  
                  return node.parentIds.map(parentId => {
                    const parent = COMBAT_UPGRADES.find(n => n.id === parentId);
                    if (!parent) return null;
  
                    const isUnlocked = unlocked.has(node.id);
                    const isAvailable = getNodeStatus(node) === 'available';
  
                    // Determine line color
                    let strokeColor = '#334155'; // default slate-700
                    if (isUnlocked) {
                        if (node.category === 'offense') strokeColor = '#ef4444'; 
                        else if (node.category === 'defense') strokeColor = '#3b82f6'; 
                        else if (node.category === 'production') strokeColor = '#10b981';
                        else if (node.category === 'special') strokeColor = '#9333ea';
                    } else if (isAvailable) {
                        strokeColor = '#ca8a04';
                    }
                    
                    const x1 = CX + parent.x;
                    const y1 = CY + parent.y;
                    const x2 = CX + node.x;
                    const y2 = CY + node.y;

                    let pathD = '';
                    const midY = (y1 + y2) / 2;

                    if (Math.abs(x2 - x1) < 10) {
                        pathD = `M ${x1} ${y1} L ${x2} ${y2}`;
                    } else if (Math.abs(y2 - y1) < 10) {
                        pathD = `M ${x1} ${y1} L ${x2} ${y2}`;
                    } else {
                        pathD = `M ${x1} ${y1} L ${x1} ${midY} L ${x2} ${midY} L ${x2} ${y2}`;
                    }

                    return (
                       <path 
                          key={`${parentId}-${node.id}`}
                          d={pathD}
                          stroke={strokeColor}
                          strokeWidth={isUnlocked ? "3" : "2"}
                          fill="none"
                          strokeDasharray={isUnlocked ? "0" : "4,4"}
                          strokeOpacity={isUnlocked ? 0.8 : 0.4}
                       />
                    );
                  });
               })}
            </svg>

            {/* Nodes */}
            {COMBAT_UPGRADES.map(node => {
               const status = getNodeStatus(node);
               const colors = getNodeColor(node, status);
               const isSpecial = node.category === 'special';
               const isSelected = selectedNodeId === node.id;

               return (
                  <div
                     key={node.id}
                     className="absolute"
                     style={{ 
                        left: CX + node.x, 
                        top: CY + node.y, 
                        transform: 'translate(-50%, -50%)',
                        zIndex: 10
                     }}
                  >
                     <button
                        onMouseDown={(e) => e.stopPropagation()} 
                        onTouchStart={(e) => e.stopPropagation()}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`
                            ${isSpecial ? 'w-14 h-14' : 'w-12 h-12'} 
                            rounded-full border-2 flex items-center justify-center transition-all duration-200 shadow-xl relative
                            ${colors.bg} ${colors.border} 
                            ${isSelected ? 'ring-4 ring-white/50 scale-110 z-20' : ''}
                            ${status === 'available' ? 'hover:scale-110 shadow-[0_0_15px_rgba(234,179,8,0.4)] cursor-pointer' : ''}
                            ${isSpecial && status === 'purchased' ? 'shadow-[0_0_20px_rgba(147,51,234,0.6)] animate-pulse' : ''}
                        `}
                     >
                        <Icon name={node.icon} size={isSpecial ? 24 : 20} className={colors.text} />
                        
                        {/* Status Badge */}
                        {status === 'available' && !isSelected && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full animate-ping" />
                        )}
                     </button>
                  </div>
               );
            })}
         </div>
      </div>
      
      {/* Detail Modal / Bottom Sheet */}
      {selectedNode && (
          <div className="absolute bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-96 bg-slate-900/95 backdrop-blur border border-slate-600 rounded-xl p-4 shadow-2xl z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
              <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg border ${getNodeColor(selectedNode, getNodeStatus(selectedNode)).bg} ${getNodeColor(selectedNode, getNodeStatus(selectedNode)).border}`}>
                          <Icon name={selectedNode.icon} size={24} className={getNodeColor(selectedNode, getNodeStatus(selectedNode)).text} />
                      </div>
                      <div>
                          <h4 className="font-bold text-white text-lg">{TRANSLATIONS[selectedNode.nameKey]?.[lang] || selectedNode.nameKey}</h4>
                          <div className="text-[10px] text-slate-400 uppercase tracking-wider">{selectedNode.category}</div>
                      </div>
                  </div>
                  <button onClick={() => setSelectedNodeId(null)} className="text-slate-500 hover:text-white"><Icon name="X" size={20} /></button>
              </div>
              
              <div className="text-sm text-slate-300 mb-4 bg-slate-950/50 p-3 rounded border border-slate-800">
                  {TRANSLATIONS[selectedNode.descriptionKey]?.[lang] || selectedNode.descriptionKey}
              </div>

              {/* Status & Action */}
              <div className="flex items-center justify-between mt-2">
                  <div className="text-xs">
                      {getNodeStatus(selectedNode) === 'purchased' ? (
                          <span className="text-blue-400 font-bold flex items-center gap-1"><Icon name="Check" size={14} /> {TRANSLATIONS.unlocked_status[lang]}</span>
                      ) : getNodeStatus(selectedNode) === 'available' ? (
                          <span className="text-yellow-400 font-bold">{TRANSLATIONS.cost[lang]}: {selectedNode.cost} {TRANSLATIONS.points[lang]}</span>
                      ) : (
                          <span className="text-slate-500">{TRANSLATIONS.locked_status[lang]}</span>
                      )}
                  </div>

                  {getNodeStatus(selectedNode) === 'available' && (
                      <button 
                          onClick={() => {
                              onUnlock(selectedNode.id);
                              // Keep selected to show "Purchased" state
                          }}
                          className="bg-yellow-600 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg active:scale-95 transition-all flex items-center gap-2"
                      >
                          {TRANSLATIONS.unlock[lang]}
                      </button>
                  )}
                  {getNodeStatus(selectedNode) === 'unavailable' && selectedNode.cost > 0 && (
                       <span className="text-red-400 text-xs">{TRANSLATIONS.not_enough_points[lang]} ({selectedNode.cost})</span>
                  )}
                  {selectedNode.autoUnlockReq && getNodeStatus(selectedNode) === 'locked' && (
                       <span className="text-purple-400 text-[10px]">Auto-Unlock via Pre-requisites</span>
                  )}
              </div>
          </div>
      )}
      
      <div className="absolute bottom-4 right-6 text-xs text-slate-500 pointer-events-none flex items-center gap-2">
         <Icon name="Move" size={12} />
         <span>{TRANSLATIONS.drag_pan[lang]}</span>
      </div>
    </div>
  );
};

export default UpgradeTree;
