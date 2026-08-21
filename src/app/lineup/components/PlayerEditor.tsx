'use client';

import { useState } from 'react';
import { Player } from '../types';
import { ROLE_GROUPS, ROLE_DESCRIPTIONS } from '../formations';
import JerseyIcon from './JerseyIcon';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  User02Icon,
  FootballIcon,
  KnightShieldIcon,
  Medicine01Icon,
  Cancel01Icon,
  Target02Icon,
  GridViewIcon,
} from '@hugeicons/core-free-icons';

interface Props {
  player: Player | null;
  kitPrimary: string;
  kitSecondary: string;
  onChange: (updated: Player) => void;
}

export default function PlayerEditor({ player, kitPrimary, kitSecondary, onChange }: Props) {
  if (!player) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4 px-8 text-center"
        style={{ color: '#64748b' }}>
        <HugeiconsIcon icon={GridViewIcon} size={48} strokeWidth={1.2} style={{ opacity: .3 }} />
        <div>
          <p className="font-bold text-sm mb-1" style={{ color: '#94a3b8' }}>No player selected</p>
          <p className="text-xs leading-relaxed" style={{ color: '#64748b' }}>
            Click any jersey on the pitch to edit their name, position, stats, and match status.
          </p>
        </div>
      </div>
    );
  }

  function update(patch: Partial<Player>) {
    onChange({ ...player!, ...patch });
  }

  const roleShort = player.role?.split(' – ')[0] ?? '';

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#e2e8e2 transparent' }}>

      {/* Player hero card */}
      <div className="p-4 flex gap-4 items-center" style={{ background: '#f8faf8', borderBottom: '1px solid #1e2d4a' }}>
        <div className="relative flex-shrink-0">
          <JerseyIcon
            primary={kitPrimary}
            secondary={kitSecondary}
            number={player.number || player.id + 1}
            size={64}
            isGK={player.id === 0}
          />
          {player.isCaptain && (
            <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: '#16a34a', fontSize: 11, fontWeight: 900, color: '#000', fontFamily: "'Bebas Neue', sans-serif" }}>
              C
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-black truncate leading-tight" style={{ fontSize: 18, fontFamily: "'Bebas Neue', sans-serif", letterSpacing: 1.5, color: '#0f172a' }}>
            {player.name || `Player ${player.id + 1}`}
          </div>
          <div className="text-xs font-semibold mt-0.5" style={{ color: '#64748b' }}>
            {player.role || 'No position set'}
          </div>
          <div className="flex gap-2 mt-1.5">
            {player.isCaptain && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(22,163,74,.15)', color: '#16a34a' }}>© CAPTAIN</span>}
            {player.isInjured && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(239,68,68,.15)', color: '#f87171' }}>🚑 INJURED</span>}
            {player.redCard && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(239,68,68,.15)', color: '#f87171' }}>🔴 RED</span>}
            {player.yellowCards > 0 && !player.redCard && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'rgba(22,163,74,.1)', color: '#16a34a' }}>🟡 ×{player.yellowCards}</span>}
          </div>
        </div>
        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 42, color: '#16a34a', lineHeight: 1, letterSpacing: -1, flexShrink: 0 }}>
          {player.number || player.id + 1}
        </div>
      </div>

      <div className="p-4 space-y-4">

        {/* Name */}
        <div>
          <label className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: '#64748b' }}>
            <HugeiconsIcon icon={User02Icon} size={11} strokeWidth={2.5} /> Player Name
          </label>
          <input
            className="w-full px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
            style={{ background: '#f8faf8', border: '1px solid #e2e8e2', color: '#0f172a', outline: 'none', fontFamily: 'inherit' }}
            placeholder="Enter full name…"
            value={player.name}
            onChange={e => update({ name: e.target.value })}
            maxLength={22}
            onFocus={e => (e.target.style.borderColor = '#16a34a')}
            onBlur={e => (e.target.style.borderColor = '#e2e8e2')}
          />
        </div>

        {/* Jersey # and Role */}
        <div className="flex gap-2">
          <div style={{ flex: '0 0 80px' }}>
            <label className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: '#64748b' }}>
              # Jersey No.
            </label>
            <input
              type="number" min={1} max={99}
              className="w-full px-3 py-2 rounded-lg text-center transition-colors"
              style={{ background: '#f0f7f0', border: '2px solid #16a34a', color: '#0f172a', outline: 'none', fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 1, fontWeight: 900 }}
              value={player.number || player.id + 1}
              onChange={e => update({ number: Math.max(1, Math.min(99, Number(e.target.value) || 1)) })}
              onFocus={e => (e.target.style.borderColor = '#14532d')}
              onBlur={e => (e.target.style.borderColor = '#16a34a')}
            />
          </div>
          <div className="flex-1">
            <label className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: '#64748b' }}>
              <HugeiconsIcon icon={GridViewIcon} size={11} strokeWidth={2.5} /> Position / Role
            </label>
            <select
              className="w-full px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              style={{ background: '#f8faf8', border: '1px solid #e2e8e2', color: '#0f172a', outline: 'none', fontFamily: 'inherit' }}
              value={player.role}
              onChange={e => update({ role: e.target.value })}
            >
              {ROLE_GROUPS.map(g => (
                <optgroup key={g.group} label={g.group}>
                  {g.options.map(r => <option key={r} value={r}>{r}</option>)}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* Status toggles */}
        <div>
          <label className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: '#64748b' }}>
            Match Status
          </label>
          <div className="grid grid-cols-2 gap-2">
            <StatusBtn
              active={player.isCaptain}
              activeClass="cap"
              onClick={() => update({ isCaptain: !player.isCaptain })}
              icon={<HugeiconsIcon icon={KnightShieldIcon} size={14} strokeWidth={2} />}
              label="Captain"
            />
            <StatusBtn
              active={player.isInjured}
              activeClass="inj"
              onClick={() => update({ isInjured: !player.isInjured })}
              icon={<HugeiconsIcon icon={Medicine01Icon} size={14} strokeWidth={2} />}
              label="Injured"
            />
            <StatusBtn
              active={player.yellowCards > 0}
              activeClass="yel"
              onClick={() => update({ yellowCards: (player.yellowCards + 1) % 3 })}
              icon={<span style={{ fontSize: 14 }}>🟡</span>}
              label={player.yellowCards === 2 ? 'Yellow ×2' : 'Yellow Card'}
            />
            <StatusBtn
              active={player.redCard}
              activeClass="red"
              onClick={() => update({ redCard: !player.redCard })}
              icon={<HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2.5} />}
              label="Red Card"
            />
          </div>
        </div>

        {/* Bench toggle */}
        <button
          onClick={() => update({ onBench: !player.onBench })}
          style={{
            width: '100%', padding: '9px', borderRadius: 10,
            border: `1.5px solid ${player.onBench ? '#16a34a' : '#e2e8e2'}`,
            background: player.onBench ? 'rgba(22,163,74,.08)' : 'transparent',
            color: player.onBench ? '#16a34a' : '#64748b',
            fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}
        >
          {player.onBench ? '↑ Move to Pitch' : '↓ Move to Bench'}
        </button>

        {/* Stats */}
        <div>
          <label className="flex items-center gap-1.5 mb-1.5" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: '#64748b' }}>
            <HugeiconsIcon icon={FootballIcon} size={11} strokeWidth={2.5} /> Match Stats
          </label>
          <div className="flex gap-2">
            <StatBox
              label="Goals"
              icon={<HugeiconsIcon icon={FootballIcon} size={12} strokeWidth={2} />}
              value={player.goals}
              onChange={v => update({ goals: v })}
            />
            <StatBox
              label="Assists"
              icon={<HugeiconsIcon icon={Target02Icon} size={12} strokeWidth={2} />}
              value={player.assists}
              onChange={v => update({ assists: v })}
            />
          </div>
        </div>

        {/* Role Guide */}
        {player.role && <RoleGuide role={player.role} />}

      </div>
    </div>
  );
}

function StatusBtn({ active, activeClass, onClick, icon, label }: {
  active: boolean; activeClass: string; onClick: () => void;
  icon: React.ReactNode; label: string;
}) {
  const styles: Record<string, { bg: string; border: string; color: string }> = {
    cap: { bg: 'rgba(22,163,74,.14)', border: '#16a34a', color: '#16a34a' },
    yel: { bg: 'rgba(22,163,74,.1)', border: '#16a34a', color: '#16a34a' },
    red: { bg: 'rgba(239,68,68,.14)', border: '#ef4444', color: '#f87171' },
    inj: { bg: 'rgba(239,68,68,.1)', border: '#ef4444', color: '#f87171' },
  };
  const s = active ? styles[activeClass] : null;
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-bold transition-all"
      style={{
        background: s ? s.bg : '#f8faf8',
        border: `1.5px solid ${s ? s.border : '#e2e8e2'}`,
        color: s ? s.color : '#64748b',
        fontFamily: 'inherit',
        cursor: 'pointer',
      }}
    >
      {icon} {label}
    </button>
  );
}

function StatBox({ label, icon, value, onChange }: {
  label: string; icon: React.ReactNode; value: number; onChange: (v: number) => void;
}) {
  return (
    <div className="flex-1 rounded-lg p-3 text-center" style={{ background: '#f8faf8', border: '1px solid #e2e8e2' }}>
      <div className="flex items-center justify-center gap-1 mb-2" style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#64748b' }}>
        {icon} {label}
      </div>
      <div className="flex items-center justify-center gap-2">
        <button onClick={() => onChange(Math.max(0, value - 1))}
          className="w-6 h-6 rounded flex items-center justify-center text-base font-bold transition-colors"
          style={{ background: '#f1f5f1', color: '#64748b', border: 'none', cursor: 'pointer' }}>
          −
        </button>
        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: '#0f172a', lineHeight: 1, letterSpacing: 1, minWidth: 32, textAlign: 'center' }}>
          {value}
        </span>
        <button onClick={() => onChange(Math.min(20, value + 1))}
          className="w-6 h-6 rounded flex items-center justify-center text-base font-bold transition-colors"
          style={{ background: '#f1f5f1', color: '#64748b', border: 'none', cursor: 'pointer' }}>
          +
        </button>
      </div>
    </div>
  );
}

function RoleGuide({ role }: { role: string }) {
  const [open, setOpen] = useState(false);
  const desc = ROLE_DESCRIPTIONS[role];
  if (!desc) return null;

  return (
    <div style={{ borderRadius: 10, overflow: 'hidden', border: '1.5px solid rgba(22,163,74,.25)', background: 'rgba(22,163,74,.04)' }}>
      {/* Header — always visible */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 14px', background: 'transparent', border: 'none',
          cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>{desc.emoji}</span>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#16a34a', letterSpacing: '.06em', textTransform: 'uppercase' }}>
              Role Guide
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: '#0f172a' }}>{role.split(' – ').slice(1).join(' ')}</div>
          </div>
        </div>
        <span style={{ fontSize: 14, color: '#16a34a', fontWeight: 700, transition: 'transform .2s', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>▾</span>
      </button>

      {/* Expanded content */}
      {open && (
        <div style={{ padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Headline */}
          <p style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', lineHeight: 1.5, margin: 0, borderTop: '1px solid rgba(22,163,74,.2)', paddingTop: 10 }}>
            {desc.headline}
          </p>

          {/* Duties */}
          <div>
            <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 6 }}>Key Responsibilities</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              {desc.duties.map((d, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <span style={{
                    flexShrink: 0, width: 18, height: 18, borderRadius: '50%',
                    background: 'rgba(22,163,74,.15)', color: '#16a34a',
                    fontSize: 9, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{i + 1}</span>
                  <span style={{ fontSize: 11, color: '#334155', lineHeight: 1.5, fontWeight: 500 }}>{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coaching tip */}
          <div style={{ background: 'rgba(22,163,74,.1)', borderRadius: 8, padding: '8px 10px', borderLeft: '3px solid #16a34a' }}>
            <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: '#16a34a', marginBottom: 3 }}>⚡ Coach Tip</div>
            <p style={{ fontSize: 11, color: '#166534', fontWeight: 600, lineHeight: 1.5, margin: 0 }}>{desc.tips}</p>
          </div>
        </div>
      )}
    </div>
  );
}
