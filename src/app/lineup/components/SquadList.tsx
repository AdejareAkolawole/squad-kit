'use client';

import { Player } from '../types';
import JerseyIcon from './JerseyIcon';

interface Props {
  players: Player[];
  selectedId: number | null;
  kitPrimary: string;
  kitSecondary: string;
  onSelect: (id: number) => void;
}

export default function SquadList({ players, selectedId, kitPrimary, kitSecondary, onSelect }: Props) {
  const totalGoals = players.reduce((a, p) => a + (p.goals || 0), 0);
  const totalAssists = players.reduce((a, p) => a + (p.assists || 0), 0);

  return (
    <div>
      {/* Squad header */}
      <div className="px-4 py-2.5 flex items-center justify-between" style={{ borderBottom: '1px solid #1e2d4a' }}>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#64748b' }}>
          Squad — {players.length}
        </span>
        {(totalGoals > 0 || totalAssists > 0) && (
          <span style={{ fontSize: 11, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 2, color: '#16a34a' }}>
            ⚽ {totalGoals}  🎯 {totalAssists}
          </span>
        )}
      </div>

      <div className="py-1">
        {players.map(p => {
          const roleShort = (p.role || '').split(' – ')[0];
          const name = p.name || `Player ${p.id + 1}`;
          const stats = [p.goals > 0 && `⚽${p.goals}`, p.assists > 0 && `🎯${p.assists}`].filter(Boolean).join(' ');

          return (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className="w-full flex items-center gap-2.5 px-3 py-2 text-left transition-colors"
              style={{
                background: p.id === selectedId ? 'rgba(22,163,74,.08)' : 'transparent',
                borderLeft: p.id === selectedId ? '2px solid #16a34a' : '2px solid transparent',
                cursor: 'pointer',
                fontFamily: 'inherit',
                border: 'none',
                borderLeft: p.id === selectedId ? '2px solid #16a34a' : '2px solid transparent',
              }}
            >
              <div className="flex-shrink-0">
                <JerseyIcon
                  primary={kitPrimary}
                  secondary={kitSecondary}
                  number={p.number || p.id + 1}
                  size={28}
                  isGK={p.id === 0}
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold truncate" style={{ color: '#0f172a' }}>
                    {name}
                  </span>
                  {p.isCaptain && <span style={{ fontSize: 10, color: '#16a34a' }}>©</span>}
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{roleShort}</span>
                  {stats && <span style={{ fontSize: 10, color: '#16a34a', fontWeight: 700 }}>{stats}</span>}
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                {p.isInjured && <span style={{ fontSize: 11 }}>🚑</span>}
                {p.yellowCards === 1 && <span style={{ fontSize: 11 }}>🟡</span>}
                {p.yellowCards === 2 && <span style={{ fontSize: 9, fontWeight: 800, color: '#d97706' }}>2🟡</span>}
                {p.redCard && <span style={{ fontSize: 11 }}>🔴</span>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
