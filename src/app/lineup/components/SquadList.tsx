'use client';

import { Player } from '../types';
import JerseyIcon from './JerseyIcon';

interface Props {
  players: Player[];
  subs: Player[];
  selectedId: number | null;
  kitPrimary: string;
  kitSecondary: string;
  onSelect: (id: number, isSub?: boolean) => void;
  onRemoveSub: (id: number) => void;
}

export default function SquadList({ players, subs, selectedId, kitPrimary, kitSecondary, onSelect, onRemoveSub }: Props) {
  const allPlayers = [...players, ...subs];
  const totalGoals = allPlayers.reduce((a, p) => a + (p.goals || 0), 0);
  const totalAssists = allPlayers.reduce((a, p) => a + (p.assists || 0), 0);

  return (
    <div>
      {/* Header */}
      <div className="px-4 py-2.5 flex items-center justify-between" style={{ borderBottom: '1px solid #e2e8e2' }}>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#64748b' }}>
          Squad — {allPlayers.length}
        </span>
        {(totalGoals > 0 || totalAssists > 0) && (
          <span style={{ fontSize: 11, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2, color: '#16a34a' }}>
            ⚽ {totalGoals}  🎯 {totalAssists}
          </span>
        )}
      </div>

      {/* Starting XI */}
      <div style={{ padding: '4px 0' }}>
        <div style={{ padding: '6px 12px 2px', fontSize: 8, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8' }}>
          Starting XI
        </div>
        {players.map(p => <PlayerRow key={p.id} p={p} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={() => onSelect(p.id, false)} />)}
      </div>

      {/* Substitutes */}
      <div style={{ borderTop: '1px solid #e2e8e2', padding: '4px 0' }}>
        <div style={{ padding: '6px 12px 2px', fontSize: 8, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Substitutes ({subs.length})</span>
        </div>
        {subs.length === 0 && (
          <div style={{ padding: '10px 16px', fontSize: 11, color: '#94a3b8', fontStyle: 'italic' }}>
            Add subs using the + button on the pitch
          </div>
        )}
        {subs.map(p => (
          <div key={p.id} style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <PlayerRow p={p} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={() => onSelect(p.id, true)} flex1 />
            <button
              onClick={() => onRemoveSub(p.id)}
              style={{
                position: 'absolute', right: 10,
                width: 18, height: 18, borderRadius: '50%',
                background: '#fee2e2', border: 'none',
                color: '#ef4444', fontSize: 13, fontWeight: 900,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', lineHeight: 1,
              }}
            >×</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlayerRow({ p, selectedId, kitPrimary, kitSecondary, onSelect, flex1 }: {
  p: Player; selectedId: number | null; kitPrimary: string; kitSecondary: string; onSelect: () => void; flex1?: boolean;
}) {
  const roleShort = (p.role || '').split(' – ')[0];
  const name = p.name || (p.isSub ? `Sub ${p.id - 999}` : `Player ${p.id + 1}`);
  const stats = [p.goals > 0 && `⚽${p.goals}`, p.assists > 0 && `🎯${p.assists}`].filter(Boolean).join(' ');

  return (
    <button
      onClick={onSelect}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 10,
        padding: '7px 12px', textAlign: 'left',
        background: p.id === selectedId ? 'rgba(22,163,74,.08)' : 'transparent',
        borderLeft: `2px solid ${p.id === selectedId ? '#16a34a' : 'transparent'}`,
        borderTop: 'none', borderRight: 'none', borderBottom: 'none',
        cursor: 'pointer', fontFamily: 'inherit',
        paddingRight: flex1 ? 32 : 12,
      }}
    >
      <div style={{ flexShrink: 0, opacity: p.onBench ? 0.6 : 1 }}>
        <JerseyIcon primary={kitPrimary} secondary={kitSecondary} number={p.number || p.id + 1} size={28} isGK={p.id === 0} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{name}</span>
          {p.isCaptain && <span style={{ fontSize: 10, color: '#16a34a' }}>©</span>}
          {p.onBench && <span style={{ fontSize: 8, fontWeight: 700, color: '#94a3b8', letterSpacing: '.05em' }}>BENCH</span>}
          {p.isSub && <span style={{ fontSize: 8, fontWeight: 800, background: 'rgba(22,163,74,.12)', color: '#16a34a', borderRadius: 3, padding: '1px 4px' }}>SUB</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 1 }}>
          <span style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{roleShort}</span>
          {stats && <span style={{ fontSize: 10, color: '#16a34a', fontWeight: 700 }}>{stats}</span>}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
        {p.isInjured && <span style={{ fontSize: 11 }}>🚑</span>}
        {p.yellowCards === 1 && <span style={{ fontSize: 11 }}>🟡</span>}
        {p.yellowCards === 2 && <span style={{ fontSize: 9, fontWeight: 800, color: '#d97706' }}>2🟡</span>}
        {p.redCard && <span style={{ fontSize: 11 }}>🔴</span>}
      </div>
    </button>
  );
}
