'use client';

import { Player, TacticArrow, TacticZone, TacticText, TacticTool, TacticZoneStyle, TacticPhaseData } from '../types';
import PlayerToken from './PlayerToken';
import TacticsOverlay from './TacticsOverlay';

interface Props {
  players: Player[];
  subs: Player[];
  selectedId: number | null;
  formation: string;
  kitPrimary: string;
  kitSecondary: string;
  onSelect: (id: number, isSub?: boolean) => void;
  onMove: (id: number, x: number, y: number) => void;
  onAddSub: () => void;
  onRemoveSub: (id: number) => void;
  // Tactics
  phaseData: TacticPhaseData;
  tacticsTool: TacticTool | null;
  activeZoneStyle: TacticZoneStyle;
  seqMode: boolean;
  nextSeq: number;
  onAddArrow: (a: TacticArrow) => void;
  onAddZone: (z: TacticZone) => void;
  onAddText: (t: TacticText) => void;
  onRemoveArrow: (id: string) => void;
  onRemoveZone: (id: string) => void;
  onRemoveText: (id: string) => void;
}

export default function Pitch({
  players, subs, selectedId, formation, kitPrimary, kitSecondary,
  onSelect, onMove, onAddSub, onRemoveSub,
  phaseData, tacticsTool, activeZoneStyle, seqMode, nextSeq,
  onAddArrow, onAddZone, onAddText, onRemoveArrow, onRemoveZone, onRemoveText,
}: Props) {
  const { arrows, zones, texts } = phaseData;

  return (
    <div
      className="flex-1 flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: '#1a3320', touchAction: tacticsTool ? 'none' : undefined }}
      data-export="pitch"
    >
      {/* Ambient stadium lighting */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(80,200,100,.07) 0%, transparent 70%)' }} />

      <style>{`
        @media (max-width: 767px) { .sq-pitch-inner { padding: 0 !important; } }
      `}</style>

      <div
        className="sq-pitch-inner relative h-full"
        style={{ maxHeight: 660, aspectRatio: '68/105', filter: 'drop-shadow(0 8px 40px rgba(0,0,0,.55))' }}
      >
        {/* Pitch surface */}
        <div
          className="w-full h-full relative overflow-hidden"
          data-pitch="true"
          style={{
            borderRadius: 3,
            border: '2px solid rgba(0,0,0,.3)',
            background: `repeating-linear-gradient(
              180deg,
              #2d7a3a 0px,   #2d7a3a calc(100% / 11),
              #2a6e35 calc(100% / 11), #2a6e35 calc(200% / 11),
              #2d7a3a calc(200% / 11), #2d7a3a calc(300% / 11),
              #2a6e35 calc(300% / 11), #2a6e35 calc(400% / 11),
              #2d7a3a calc(400% / 11), #2d7a3a calc(500% / 11),
              #2a6e35 calc(500% / 11), #2a6e35 calc(600% / 11),
              #2d7a3a calc(600% / 11), #2d7a3a calc(700% / 11),
              #2a6e35 calc(700% / 11), #2a6e35 calc(800% / 11),
              #2d7a3a calc(800% / 11), #2d7a3a calc(900% / 11),
              #2a6e35 calc(900% / 11), #2a6e35 calc(1000% / 11),
              #2d7a3a calc(1000% / 11), #2d7a3a 100%
            )`,
          }}
        >
          {/* Edge shadows */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to bottom, rgba(0,0,0,.2), transparent)', pointerEvents: 'none', zIndex: 2 }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to top, rgba(0,0,0,.2), transparent)', pointerEvents: 'none', zIndex: 2 }} />

          {/* Pitch lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 68 105" preserveAspectRatio="none" style={{ zIndex: 3 }}>
            <rect x="1" y="1" width="66" height="103" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <line x1="1" y1="52.5" x2="67" y2="52.5" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <circle cx="34" cy="52.5" r="9.15" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <circle cx="34" cy="52.5" r="1" fill="rgba(255,255,255,.9)" />
            <rect x="13.84" y="1" width="40.32" height="16.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <rect x="24.84" y="1" width="18.32" height="5.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <rect x="29.5" y=".2" width="9" height="1.8" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" strokeWidth=".5" />
            <circle cx="34" cy="12" r="1" fill="rgba(255,255,255,.9)" />
            <path d="M25.3,17.5 A9.15,9.15 0 0,1 42.7,17.5" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".65" />
            <rect x="13.84" y="87.5" width="40.32" height="16.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <rect x="24.84" y="98.5" width="18.32" height="5.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            <rect x="29.5" y="103" width="9" height="1.8" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" strokeWidth=".5" />
            <circle cx="34" cy="93" r="1" fill="rgba(255,255,255,.9)" />
            <path d="M25.3,87.5 A9.15,9.15 0 0,0 42.7,87.5" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".65" />
            <path d="M1,1 Q3,1 3,3" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M67,1 Q65,1 65,3" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M1,104 Q3,104 3,102" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M67,104 Q65,104 65,102" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
          </svg>

          {/* Players */}
          {players.filter(p => !p.onBench).map(p => (
            <PlayerToken
              key={p.id}
              player={p}
              selected={p.id === selectedId}
              kitPrimary={kitPrimary}
              kitSecondary={kitSecondary}
              isGK={p.id === 0}
              onClick={() => !tacticsTool && onSelect(p.id)}
              onMove={onMove}
              disabled={!!tacticsTool}
            />
          ))}

          {/* Tactics overlay */}
          {tacticsTool ? (
            <TacticsOverlay
              arrows={arrows} zones={zones} texts={texts}
              activeTool={tacticsTool} activeZoneStyle={activeZoneStyle}
              seqMode={seqMode} nextSeq={nextSeq}
              players={players}
              onAddArrow={onAddArrow} onAddZone={onAddZone} onAddText={onAddText}
              onRemoveArrow={onRemoveArrow} onRemoveZone={onRemoveZone} onRemoveText={onRemoveText}
            />
          ) : (arrows.length > 0 || zones.length > 0 || texts.length > 0) ? (
            // Read-only render
            <svg viewBox="0 0 100 100" preserveAspectRatio="none"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 15, pointerEvents: 'none' }}>
              <defs>
                {(['run','pass','press','dribble'] as const).map(k => {
                  const c = { run:'#fbbf24', pass:'#fff', press:'#ef4444', dribble:'#f97316' }[k];
                  return <marker key={k} id={`ro-${k}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L0,7 L7,3.5 z" fill={c} />
                  </marker>;
                })}
              </defs>
              {/* Zones */}
              {zones.map(z => {
                const zs = { press:'rgba(239,68,68,.18)', defend:'rgba(59,130,246,.18)', attack:'rgba(34,197,94,.18)', neutral:'rgba(255,255,255,.1)' }[z.zoneStyle];
                const sc = { press:'rgba(239,68,68,.8)', defend:'rgba(59,130,246,.8)', attack:'rgba(34,197,94,.8)', neutral:'rgba(255,255,255,.5)' }[z.zoneStyle];
                return z.shape === 'circle'
                  ? <ellipse key={z.id} cx={z.x} cy={z.y} rx={z.w/2} ry={z.h/2} fill={zs} stroke={sc} strokeWidth="1.2" strokeDasharray="3,2" opacity={0.88} />
                  : <rect key={z.id} x={z.x} y={z.y} width={z.w} height={z.h} rx="1" fill={zs} stroke={sc} strokeWidth="1.2" strokeDasharray="3,2" opacity={0.88} />;
              })}
              {/* Arrows */}
              {arrows.map(a => {
                const s = { run:'#fbbf24', pass:'#fff', press:'#ef4444', dribble:'#f97316' }[a.style];
                const dk = { run:undefined, pass:undefined, press:'4,3', dribble:'2,2' }[a.style];
                const mx=(a.x1+a.x2)/2, my=(a.y1+a.y2)/2;
                const dx=a.x2-a.x1, dy=a.y2-a.y1, len=Math.sqrt(dx*dx+dy*dy)||1, off=len*0.22;
                const d=`M ${a.x1} ${a.y1} Q ${mx+(-dy/len)*off} ${my+(dx/len)*off} ${a.x2} ${a.y2}`;
                return <g key={a.id}>
                  <path d={d} fill="none" stroke={s} strokeWidth="2" strokeLinecap="round" strokeDasharray={dk} markerEnd={`url(#ro-${a.style})`} opacity={0.9} />
                  {a.seq != null && <>
                    <circle cx={mx} cy={my} r="3.5" fill="#0f172a" stroke={s} strokeWidth="0.8" />
                    <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize="3.2" fontWeight="bold" fontFamily="Arial">{a.seq}</text>
                  </>}
                </g>;
              })}
              {/* Texts */}
              {texts.map(t => (
                <text key={t.id} x={t.x} y={t.y} textAnchor="middle" dominantBaseline="middle"
                  fill="#fff" fontSize="4.5" fontWeight="800" fontFamily="Arial"
                  style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,.9))' }}>{t.text}</text>
              ))}
            </svg>
          ) : null}

          {/* Formation watermark */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none select-none"
            style={{ fontSize: 11, fontWeight: 900, letterSpacing: 5, color: 'rgba(255,255,255,.22)', fontFamily: "'Satoshi', system-ui", zIndex: 4 }}>
            {formation}
          </div>
        </div>
      </div>

      {/* Subs bench */}
      <div style={{
        position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 6,
        background: 'rgba(0,0,0,.6)', backdropFilter: 'blur(10px)',
        borderRadius: 14, padding: '6px 10px',
        border: '1px solid rgba(255,255,255,.15)',
        zIndex: 20, maxWidth: '90%', flexWrap: 'wrap', justifyContent: 'center',
      }}>
        <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,.45)', marginRight: 2, whiteSpace: 'nowrap' }}>SUBS</span>
        {players.filter(p => p.onBench).map(p => (
          <PlayerToken key={p.id} player={p} selected={p.id === selectedId}
            kitPrimary={kitPrimary} kitSecondary={kitSecondary} isGK={p.id === 0}
            onClick={() => onSelect(p.id)} onMove={onMove} benchMode />
        ))}
        {subs.map(p => (
          <div key={p.id} style={{ position: 'relative' }}>
            <PlayerToken player={p} selected={p.id === selectedId}
              kitPrimary={kitPrimary} kitSecondary={kitSecondary} isGK={false}
              onClick={() => onSelect(p.id, true)} onMove={onMove} benchMode />
            <button onClick={e => { e.stopPropagation(); onRemoveSub(p.id); }}
              style={{ position: 'absolute', top: -5, right: -5, width: 14, height: 14, borderRadius: '50%', background: '#ef4444', border: '1.5px solid #fff', color: '#fff', fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10, lineHeight: 1 }}>×</button>
          </div>
        ))}
        {subs.length < 9 && (
          <button onClick={onAddSub} style={{ width: 34, height: 40, borderRadius: 8, background: 'rgba(22,163,74,.25)', border: '1.5px dashed rgba(22,163,74,.7)', color: '#4ade80', fontSize: 20, fontWeight: 300, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>+</button>
        )}
      </div>
    </div>
  );
}
