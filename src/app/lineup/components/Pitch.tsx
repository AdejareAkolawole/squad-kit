'use client';

import { Player } from '../types';
import PlayerToken from './PlayerToken';

interface Props {
  players: Player[];
  selectedId: number | null;
  formation: string;
  kitPrimary: string;
  kitSecondary: string;
  onSelect: (id: number) => void;
  onMove: (id: number, x: number, y: number) => void;
}

export default function Pitch({ players, selectedId, formation, kitPrimary, kitSecondary, onSelect, onMove }: Props) {
  return (
    <div
      className="flex-1 flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: '#1a3320' }}
    >
      {/* Ambient stadium lighting */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(80,200,100,.07) 0%, transparent 70%)' }} />

      <style>{`
        @media (max-width: 767px) { .sq-pitch-inner { max-height: 100% !important; padding: 2px !important; } }
      `}</style>
      <div
        className="sq-pitch-inner relative h-full"
        style={{
          maxHeight: 660,
          aspectRatio: '68/105',
          filter: 'drop-shadow(0 8px 40px rgba(0,0,0,.55))',
        }}
      >
        {/* Pitch surface with alternating stripe pattern */}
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
          {/* Top edge shadow */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to bottom, rgba(0,0,0,.2), transparent)', pointerEvents: 'none', zIndex: 2 }} />
          {/* Bottom edge shadow */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 40, background: 'linear-gradient(to top, rgba(0,0,0,.2), transparent)', pointerEvents: 'none', zIndex: 2 }} />

          {/* Pitch lines SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 68 105"
            preserveAspectRatio="none"
            style={{ zIndex: 3 }}
          >
            {/* Outer boundary */}
            <rect x="1" y="1" width="66" height="103" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />

            {/* Halfway line */}
            <line x1="1" y1="52.5" x2="67" y2="52.5" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />

            {/* Center circle */}
            <circle cx="34" cy="52.5" r="9.15" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            {/* Center spot */}
            <circle cx="34" cy="52.5" r="1" fill="rgba(255,255,255,.9)" />

            {/* ── TOP HALF ── */}
            {/* Penalty area */}
            <rect x="13.84" y="1" width="40.32" height="16.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            {/* Goal area (6-yard box) */}
            <rect x="24.84" y="1" width="18.32" height="5.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            {/* Goal net area */}
            <rect x="29.5" y=".2" width="9" height="1.8" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" strokeWidth=".5" />
            {/* Penalty spot */}
            <circle cx="34" cy="12" r="1" fill="rgba(255,255,255,.9)" />
            {/* Penalty arc */}
            <path d="M25.3,17.5 A9.15,9.15 0 0,1 42.7,17.5" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".65" />

            {/* ── BOTTOM HALF ── */}
            {/* Penalty area */}
            <rect x="13.84" y="87.5" width="40.32" height="16.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            {/* Goal area */}
            <rect x="24.84" y="98.5" width="18.32" height="5.5" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth=".7" />
            {/* Goal net area */}
            <rect x="29.5" y="103" width="9" height="1.8" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" strokeWidth=".5" />
            {/* Penalty spot */}
            <circle cx="34" cy="93" r="1" fill="rgba(255,255,255,.9)" />
            {/* Penalty arc */}
            <path d="M25.3,87.5 A9.15,9.15 0 0,0 42.7,87.5" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth=".65" />

            {/* Corner arcs */}
            <path d="M1,1 Q3,1 3,3" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M67,1 Q65,1 65,3" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M1,104 Q3,104 3,102" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
            <path d="M67,104 Q65,104 65,102" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth=".6" />
          </svg>

          {/* On-pitch players only */}
          {players.filter(p => !p.onBench).map(p => (
            <PlayerToken
              key={p.id}
              player={p}
              selected={p.id === selectedId}
              kitPrimary={kitPrimary}
              kitSecondary={kitSecondary}
              isGK={p.id === 0}
              onClick={() => onSelect(p.id)}
              onMove={onMove}
            />
          ))}

          {/* Formation watermark */}
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none select-none"
            style={{ fontSize: 11, fontWeight: 900, letterSpacing: 5, color: 'rgba(255,255,255,.22)', fontFamily: "'Satoshi', system-ui", zIndex: 4 }}
          >
            {formation}
          </div>
        </div>
      </div>

      {/* Bench strip */}
      {players.some(p => p.onBench) && (
        <div style={{
          position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,0,0,.55)', backdropFilter: 'blur(8px)',
          borderRadius: 12, padding: '6px 12px',
          border: '1px solid rgba(255,255,255,.12)',
          zIndex: 20,
        }}>
          <span style={{ fontSize: 9, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.5)', marginRight: 4 }}>BENCH</span>
          {players.filter(p => p.onBench).map(p => (
            <div key={p.id} onClick={() => onSelect(p.id)}
              style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                filter: p.id === selectedId ? 'drop-shadow(0 0 6px rgba(22,163,74,.9))' : undefined }}>
              <PlayerToken
                player={p}
                selected={p.id === selectedId}
                kitPrimary={kitPrimary}
                kitSecondary={kitSecondary}
                isGK={p.id === 0}
                onClick={() => onSelect(p.id)}
                onMove={onMove}
                benchMode
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
