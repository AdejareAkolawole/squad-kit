'use client';

import { useRef } from 'react';
import { Player } from '../types';
import JerseyIcon from './JerseyIcon';

interface Props {
  player: Player;
  selected: boolean;
  kitPrimary: string;
  kitSecondary: string;
  isGK: boolean;
  onClick: () => void;
  onMove: (id: number, x: number, y: number) => void;
  benchMode?: boolean;
  disabled?: boolean;
}

export default function PlayerToken({ player, selected, kitPrimary, kitSecondary, isGK, onClick, onMove, benchMode = false, disabled = false }: Props) {
  const roleShort = player.role?.split(' – ')[0] ?? '';
  const displayName = player.name || `P${player.id + 1}`;
  const dragRef = useRef({ dragging: false, startX: 0, startY: 0 });
  const tokenRef = useRef<HTMLDivElement>(null);

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (benchMode || disabled) return;
    e.stopPropagation();
    e.preventDefault();

    const el = tokenRef.current;
    if (!el) return;
    const pitch = el.closest('[data-pitch]') as HTMLElement | null;
    if (!pitch) return;

    dragRef.current = { dragging: false, startX: e.clientX, startY: e.clientY };
    el.setPointerCapture(e.pointerId);

    const rect = pitch.getBoundingClientRect();

    function clamp(val: number, min: number, max: number) { return Math.max(min, Math.min(max, val)); }

    function onMove2(e2: PointerEvent) {
      const dx = Math.abs(e2.clientX - dragRef.current.startX);
      const dy = Math.abs(e2.clientY - dragRef.current.startY);
      if (!dragRef.current.dragging && (dx > 3 || dy > 3)) {
        dragRef.current.dragging = true;
        el!.style.zIndex = '100';
        el!.style.transition = 'none';
      }
      if (!dragRef.current.dragging) return;

      // Update DOM directly — no React re-render during drag
      const xPct = clamp(((e2.clientX - rect.left) / rect.width) * 100, 6, 94);
      const yPct = clamp(((e2.clientY - rect.top) / rect.height) * 100, 4, 96);
      el!.style.left = `${xPct}%`;
      el!.style.top = `${yPct}%`;
    }

    function onUp(e2: PointerEvent) {
      el!.removeEventListener('pointermove', onMove2);
      el!.removeEventListener('pointerup', onUp);
      el!.style.zIndex = selected ? '20' : '10';
      el!.style.transition = '';

      if (!dragRef.current.dragging) {
        onClick();
      } else {
        // Commit final position to React state just once
        const xPct = clamp(((e2.clientX - rect.left) / rect.width) * 100, 6, 94);
        const yPct = clamp(((e2.clientY - rect.top) / rect.height) * 100, 4, 96);
        onMove(player.id, xPct, yPct);
      }
      dragRef.current.dragging = false;
    }

    el.addEventListener('pointermove', onMove2);
    el.addEventListener('pointerup', onUp);
  }

  const jerseySize = benchMode ? 34 : 54;

  if (benchMode) {
    return (
      <div
        onClick={onClick}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
          cursor: 'pointer', userSelect: 'none',
        }}
      >
        <JerseyBadge
          player={player} kitPrimary={kitPrimary} kitSecondary={kitSecondary}
          isGK={isGK} selected={selected} jerseySize={jerseySize}
        />
      </div>
    );
  }

  return (
    <div
      ref={tokenRef}
      onPointerDown={handlePointerDown}
      style={{
        position: 'absolute',
        left: `${player.x}%`,
        top: `${player.y}%`,
        transform: 'translate(-50%, -50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 3,
        cursor: disabled ? 'default' : 'grab',
        zIndex: selected ? 20 : 10,
        userSelect: 'none',
        touchAction: 'none',
        willChange: 'left, top',
        pointerEvents: disabled ? 'none' : undefined,
      }}
    >
      <JerseyBadge
        player={player} kitPrimary={kitPrimary} kitSecondary={kitSecondary}
        isGK={isGK} selected={selected} jerseySize={jerseySize}
      />

      {/* Name label */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(0,0,0,.82) 0%, rgba(5,15,5,.88) 100%)',
        backdropFilter: 'blur(8px)',
        borderRadius: 5,
        padding: '3px 7px',
        textAlign: 'center',
        maxWidth: 84,
        border: '1px solid rgba(255,255,255,.08)',
        boxShadow: '0 2px 8px rgba(0,0,0,.6)',
      }}>
        <div style={{
          color: '#fff',
          fontSize: 11,
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '.5px',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          lineHeight: 1.3,
          fontFamily: "'Bebas Neue', system-ui",
        }}>
          {displayName}{player.isCaptain ? <span style={{ color: '#4ade80' }}> ©</span> : null}
        </div>
        {roleShort && (
          <div style={{ color: 'rgba(255,255,255,.5)', fontSize: 7.5, fontWeight: 700, lineHeight: 1.2, letterSpacing: '.3px', textTransform: 'uppercase' }}>
            {roleShort}
          </div>
        )}
      </div>

      {/* Stats pill */}
      {(player.goals > 0 || player.assists > 0) && (
        <div style={{
          display: 'flex', gap: 3,
          fontSize: 8, fontWeight: 700,
          color: '#fff',
          textShadow: '0 1px 4px rgba(0,0,0,.9)',
          marginTop: -1,
        }}>
          {player.goals > 0 && <span>⚽{player.goals}</span>}
          {player.assists > 0 && <span>🎯{player.assists}</span>}
        </div>
      )}
    </div>
  );
}

function JerseyBadge({ player, kitPrimary, kitSecondary, isGK, selected, jerseySize }: {
  player: Player; kitPrimary: string; kitSecondary: string;
  isGK: boolean; selected: boolean; jerseySize: number;
}) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        transform: selected ? 'scale(1.2)' : 'scale(1)',
        transition: 'transform .15s cubic-bezier(.34,1.56,.64,1)',
        filter: selected
          ? 'drop-shadow(0 0 8px rgba(22,163,74,.8)) drop-shadow(0 4px 10px rgba(0,0,0,.8))'
          : 'drop-shadow(0 3px 7px rgba(0,0,0,.7))',
      }}>
        <JerseyIcon
          primary={kitPrimary}
          secondary={kitSecondary}
          number={player.number || player.id + 1}
          size={jerseySize}
          isGK={isGK}
        />
      </div>

      {/* Captain armband */}
      {player.isCaptain && (
        <div style={{
          position: 'absolute', top: -4, left: -4,
          width: 17, height: 17, borderRadius: '50%',
          background: 'linear-gradient(135deg, #16a34a, #14532d)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Bebas Neue', system-ui", fontSize: 11, color: '#fff',
          boxShadow: '0 0 6px rgba(22,163,74,.7)',
          border: '1.5px solid rgba(255,255,255,.25)',
          zIndex: 5,
        }}>C</div>
      )}

      {/* Card indicator */}
      {player.redCard ? (
        <div style={{
          position: 'absolute', top: -4, right: -4,
          width: 10, height: 14, borderRadius: 2,
          background: '#ef4444',
          boxShadow: '0 1px 4px rgba(239,68,68,.6)',
          zIndex: 5,
        }} />
      ) : player.yellowCards === 2 ? (
        <div style={{ position: 'absolute', top: -4, right: -4, display: 'flex', gap: 1, zIndex: 5 }}>
          <div style={{ width: 8, height: 11, borderRadius: 1.5, background: '#f5c518' }} />
          <div style={{ width: 8, height: 11, borderRadius: 1.5, background: '#e07000', marginLeft: -4 }} />
        </div>
      ) : player.yellowCards === 1 ? (
        <div style={{
          position: 'absolute', top: -4, right: -4,
          width: 10, height: 14, borderRadius: 2, background: '#f5c518',
          boxShadow: '0 1px 4px rgba(245,197,24,.5)', zIndex: 5,
        }} />
      ) : null}

      {/* Injury cross */}
      {player.isInjured && (
        <div style={{
          position: 'absolute', bottom: -3, right: -3,
          width: 14, height: 14, borderRadius: '50%',
          background: '#ef4444',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 1px 4px rgba(239,68,68,.6)',
          zIndex: 5,
        }}>
          <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
            <rect x="3" y="0" width="2" height="8" rx="1" fill="white" />
            <rect x="0" y="3" width="8" height="2" rx="1" fill="white" />
          </svg>
        </div>
      )}
    </div>
  );
}
