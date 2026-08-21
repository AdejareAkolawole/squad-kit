'use client';

import { useState, useEffect } from 'react';
import { Player, MatchInfo } from './types';
import { FORMATIONS, buildPlayers } from './formations';
import Pitch from './components/Pitch';
import PlayerEditor from './components/PlayerEditor';
import SquadList from './components/SquadList';
import OnboardingModal from './components/OnboardingModal';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FootballIcon,
  ArrowUpDownIcon,
  PaintBoardIcon,
  Refresh01Icon,
  Calendar04Icon,
  Location01Icon,
  User02Icon,
} from '@hugeicons/core-free-icons';

export default function LineupPage() {
  const [teamName, setTeamName] = useState('MY SQUAD');
  const [size, setSize] = useState(11);
  const [formation, setFormation] = useState('4-4-2');
  const [kitPrimary, setKitPrimary] = useState('#16a34a');
  const [kitSecondary, setKitSecondary] = useState('#ffffff');
  const [players, setPlayers] = useState<Player[]>(() => buildPlayers(11, '4-4-2'));
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [matchInfo, setMatchInfo] = useState<MatchInfo>({ opponent: '', date: '', venue: '' });
  const [sidebarTab, setSidebarTab] = useState<'editor' | 'squad'>('editor');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mobileView, setMobileView] = useState<'pitch' | 'editor' | 'squad'>('pitch');

  useEffect(() => {
    const seen = localStorage.getItem('squadkit-onboarded');
    if (!seen) setShowOnboarding(true);
  }, []);

  function finishOnboarding(name: string, primary: string, secondary: string) {
    setTeamName(name);
    setKitPrimary(primary);
    setKitSecondary(secondary);
    setShowOnboarding(false);
    localStorage.setItem('squadkit-onboarded', '1');
  }

  const selectedPlayer = players.find(p => p.id === selectedId) ?? null;
  const availableFormations = Object.keys(FORMATIONS[size]);

  function changeSize(newSize: number) {
    const newFm = Object.keys(FORMATIONS[newSize])[0];
    setSize(newSize);
    setFormation(newFm);
    setPlayers(buildPlayers(newSize, newFm, players));
    setSelectedId(null);
  }

  function changeFormation(fm: string) {
    setFormation(fm);
    setPlayers(buildPlayers(size, fm, players));
    setSelectedId(null);
  }

  function updatePlayer(updated: Player) {
    if (updated.isCaptain && !players.find(p => p.id === updated.id)?.isCaptain) {
      setPlayers(prev => prev.map(p => p.id === updated.id ? updated : { ...p, isCaptain: false }));
    } else {
      setPlayers(prev => prev.map(p => p.id === updated.id ? updated : p));
    }
  }

  function selectPlayer(id: number) {
    setSelectedId(id);
    setSidebarTab('editor');
    setMobileView('editor');
  }

  function movePlayer(id: number, x: number, y: number) {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, x, y } : p));
  }

  function confirmReset() {
    if (!confirm('Reset all player data?')) return;
    setPlayers(buildPlayers(size, formation));
    setSelectedId(null);
  }

  const totalGoals = players.reduce((a, p) => a + (p.goals || 0), 0);
  const totalAssists = players.reduce((a, p) => a + (p.assists || 0), 0);

  return (
    <>
      <style>{`
        .sq-topbar-controls { display: flex; }
        .sq-sidebar { display: flex; }
        .sq-matchday { display: flex; }
        .sq-mobile-nav { display: none; }
        .sq-pitch-wrap { display: flex; }
        .sq-mobile-panel { display: none; }
        .sq-built-by { display: flex; }

        @media (max-width: 767px) {
          .sq-topbar-controls { display: none; }
          .sq-sidebar { display: none; }
          .sq-matchday { display: none; }
          .sq-mobile-nav { display: flex !important; }
          .sq-built-by { display: none; }

          .sq-pitch-wrap { display: ${mobileView === 'pitch' ? 'flex' : 'none'} !important; }
          .sq-mobile-panel { display: ${mobileView !== 'pitch' ? 'flex' : 'none'} !important; flex-direction: column; flex: 1; overflow: hidden; background: #fff; }
        }
      `}</style>

      <div style={{
        display: 'flex', flexDirection: 'column',
        height: '100dvh',
        background: '#f0f4f0',
        color: '#0f172a',
        fontFamily: "'Satoshi', system-ui, -apple-system, sans-serif",
      }}>

        {/* ── TOPBAR ── */}
        <div style={{
          height: 58,
          background: '#ffffff',
          borderBottom: '1px solid #e2e8e2',
          display: 'flex',
          alignItems: 'center',
          flexShrink: 0,
          position: 'relative',
          zIndex: 30,
        }}>
          {/* Logo + brand + team name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px', borderRight: '1px solid #e2e8e2', height: '100%', flexShrink: 0 }}>
            <div style={{
              width: 32, height: 32,
              background: 'linear-gradient(135deg, #16a34a 0%, #14532d 100%)',
              borderRadius: 9,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 10px rgba(22,163,74,.4)',
              flexShrink: 0,
            }}>
              <HugeiconsIcon icon={FootballIcon} size={17} strokeWidth={2} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: "'Satoshi', system-ui", fontSize: 13, fontWeight: 900, color: '#0f172a', letterSpacing: -.3, lineHeight: 1 }}>
                SquadKit
              </div>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#16a34a', letterSpacing: '.05em', textTransform: 'uppercase', lineHeight: 1.4 }}>
                Lineup Builder
              </div>
            </div>
            <div style={{ width: 1, background: '#e2e8e2', height: 24, margin: '0 4px' }} />
            <input
              style={{
                fontFamily: "'Satoshi', system-ui",
                fontSize: 13,
                letterSpacing: .2,
                fontWeight: 800,
                background: 'transparent',
                border: 'none',
                borderBottom: '2px solid #16a34a',
                color: '#0f172a',
                width: 110,
                paddingBottom: 2,
                outline: 'none',
              }}
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              maxLength={18}
              placeholder="YOUR TEAM"
            />
          </div>

          {/* Controls — desktop only */}
          <div className="sq-topbar-controls" style={{ alignItems: 'center', height: '100%', overflowX: 'auto', flex: 1 }}>
            {/* Size */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', borderRight: '1px solid #e2e8e2', height: '100%', flexShrink: 0 }}>
              <span style={labelStyle}>Players</span>
              <select style={selectStyle} value={size} onChange={e => changeSize(Number(e.target.value))}>
                {[4,5,6,7,8,9,10,11].map(n => <option key={n} value={n}>{n}v{n}</option>)}
              </select>
            </div>
            {/* Formation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', borderRight: '1px solid #e2e8e2', height: '100%', flexShrink: 0 }}>
              <HugeiconsIcon icon={ArrowUpDownIcon} size={13} strokeWidth={2.5} color="#64748b" />
              <span style={labelStyle}>Formation</span>
              <select style={{ ...selectStyle, fontWeight: 800, fontSize: 13 }} value={formation} onChange={e => changeFormation(e.target.value)}>
                {availableFormations.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            {/* Kit */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', borderRight: '1px solid #e2e8e2', height: '100%', flexShrink: 0 }}>
              <HugeiconsIcon icon={PaintBoardIcon} size={13} strokeWidth={2.5} color="#64748b" />
              <span style={labelStyle}>Kit</span>
              <ColorSwatch color={kitPrimary} onChange={setKitPrimary} title="Primary" />
              <ColorSwatch color={kitSecondary} onChange={setKitSecondary} title="Secondary" />
            </div>
            {/* Reset */}
            <div style={{ padding: '0 12px', flexShrink: 0 }}>
              <button onClick={confirmReset} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 12px', borderRadius: 7,
                border: '1px solid #e2e8e2',
                background: 'transparent', color: '#64748b',
                fontSize: 11, fontWeight: 700, cursor: 'pointer',
                fontFamily: 'inherit',
              }}>
                <HugeiconsIcon icon={Refresh01Icon} size={12} strokeWidth={2.5} /> Reset
              </button>
            </div>
          </div>

          {/* Mobile quick controls (kit + formation) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', marginLeft: 'auto' }} className="sq-mobile-controls-inline">
            <style>{`@media (min-width: 768px) { .sq-mobile-controls-inline { display: none !important; } }`}</style>
            <ColorSwatch color={kitPrimary} onChange={setKitPrimary} title="Primary" />
            <ColorSwatch color={kitSecondary} onChange={setKitSecondary} title="Secondary" />
            <select style={{ ...selectStyle, fontSize: 12, padding: '4px 8px' }} value={formation} onChange={e => changeFormation(e.target.value)}>
              {availableFormations.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>

        {/* ── MAIN ── */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>

          {/* Pitch — hidden on mobile when viewing editor/squad */}
          <div className="sq-pitch-wrap" style={{ flex: 1, minWidth: 0, overflow: 'hidden' }}>
            <Pitch
              players={players}
              selectedId={selectedId}
              formation={formation}
              kitPrimary={kitPrimary}
              kitSecondary={kitSecondary}
              onSelect={selectPlayer}
              onMove={movePlayer}
            />
          </div>

          {/* Desktop sidebar */}
          <div className="sq-sidebar" style={{
            width: 308,
            minWidth: 290,
            background: '#ffffff',
            borderLeft: '1px solid #e2e8e2',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', flexShrink: 0, borderBottom: '1px solid #e2e8e2' }}>
              <SidebarTab active={sidebarTab === 'editor'} onClick={() => setSidebarTab('editor')}
                icon={<HugeiconsIcon icon={FootballIcon} size={14} strokeWidth={2} />} label="Player" />
              <SidebarTab active={sidebarTab === 'squad'} onClick={() => setSidebarTab('squad')}
                icon={<HugeiconsIcon icon={User02Icon} size={14} strokeWidth={2} />} label={`Squad (${players.length})`} />
            </div>
            <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: '#e2e8e2 transparent' }}>
              {sidebarTab === 'editor'
                ? <PlayerEditor player={selectedPlayer} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onChange={updatePlayer} />
                : <SquadList players={players} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={selectPlayer} />
              }
            </div>
          </div>

          {/* Mobile panel — editor or squad */}
          <div className="sq-mobile-panel">
            <div style={{ display: 'flex', flexShrink: 0, borderBottom: '1px solid #e2e8e2' }}>
              <SidebarTab active={mobileView === 'editor'} onClick={() => setMobileView('editor')}
                icon={<HugeiconsIcon icon={FootballIcon} size={14} strokeWidth={2} />} label="Player" />
              <SidebarTab active={mobileView === 'squad'} onClick={() => setMobileView('squad')}
                icon={<HugeiconsIcon icon={User02Icon} size={14} strokeWidth={2} />} label={`Squad (${players.length})`} />
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {mobileView === 'editor'
                ? <PlayerEditor player={selectedPlayer} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onChange={updatePlayer} />
                : <SquadList players={players} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={(id) => { setSelectedId(id); setMobileView('editor'); }} />
              }
            </div>
          </div>
        </div>

        {/* ── MATCHDAY BAR — desktop only ── */}
        <div className="sq-matchday" style={{
          height: 46,
          background: '#ffffff',
          borderTop: '1px solid #e2e8e2',
          alignItems: 'center',
          gap: 14,
          padding: '0 20px',
          flexShrink: 0,
        }}>
          <HugeiconsIcon icon={Calendar04Icon} size={13} strokeWidth={2} color="#64748b" />
          <span style={labelStyle}>Matchday</span>
          <input style={mdInputStyle} placeholder="vs Opponent" value={matchInfo.opponent}
            onChange={e => setMatchInfo(m => ({ ...m, opponent: e.target.value }))} />
          <input type="date" style={{ ...mdInputStyle, width: 128 }} value={matchInfo.date}
            onChange={e => setMatchInfo(m => ({ ...m, date: e.target.value }))} />
          <HugeiconsIcon icon={Location01Icon} size={13} strokeWidth={2} color="#64748b" />
          <input style={mdInputStyle} placeholder="Venue" value={matchInfo.venue}
            onChange={e => setMatchInfo(m => ({ ...m, venue: e.target.value }))} />
          {(totalGoals > 0 || totalAssists > 0) && (
            <div style={{ marginLeft: 'auto', fontSize: 17, letterSpacing: 2, color: '#16a34a', fontWeight: 800 }}>
              ⚽ {totalGoals} &nbsp; 🎯 {totalAssists}
            </div>
          )}
        </div>

        {/* ── MOBILE BOTTOM NAV ── */}
        <div className="sq-mobile-nav" style={{
          height: 60,
          background: '#ffffff',
          borderTop: '1px solid #e2e8e2',
          alignItems: 'stretch',
          flexShrink: 0,
          zIndex: 40,
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}>
          {([
            { view: 'pitch', icon: <HugeiconsIcon icon={FootballIcon} size={20} strokeWidth={2} />, label: 'Pitch' },
            { view: 'editor', icon: <HugeiconsIcon icon={PaintBoardIcon} size={20} strokeWidth={2} />, label: 'Player' },
            { view: 'squad', icon: <HugeiconsIcon icon={User02Icon} size={20} strokeWidth={2} />, label: `Squad` },
          ] as const).map(tab => (
            <button
              key={tab.view}
              onClick={() => setMobileView(tab.view)}
              style={{
                flex: 1,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
                background: 'transparent',
                border: 'none',
                borderTop: `2.5px solid ${mobileView === tab.view ? '#16a34a' : 'transparent'}`,
                color: mobileView === tab.view ? '#16a34a' : '#94a3b8',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
                transition: 'color .15s',
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── BUILT BY FOOTER — desktop only ── */}
        <a
          className="sq-built-by"
          href="https://adejareakolawle.click"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'fixed', bottom: 14, right: 16, zIndex: 50,
            alignItems: 'center', gap: 5,
            padding: '5px 10px', borderRadius: 20,
            background: 'rgba(255,255,255,.92)',
            backdropFilter: 'blur(8px)',
            border: '1px solid #e2e8e2',
            fontSize: 10, fontWeight: 700, letterSpacing: '.04em',
            color: '#16a34a', textDecoration: 'none',
            boxShadow: '0 2px 12px rgba(0,0,0,.1)',
            fontFamily: "'Satoshi', system-ui, sans-serif",
          }}
        >
          ⚡ Built by <span style={{ color: '#0f172a' }}>codewithadejare</span>
        </a>

        {showOnboarding && <OnboardingModal onDone={finishOnboarding} />}
      </div>
    </>
  );
}

/* ── Shared tiny components ── */
const labelStyle: React.CSSProperties = {
  fontSize: 9, fontWeight: 700, letterSpacing: '.1em',
  textTransform: 'uppercase', color: '#64748b',
};

const selectStyle: React.CSSProperties = {
  background: '#f8faf8',
  border: '1px solid #e2e8e2',
  color: '#0f172a',
  padding: '5px 10px',
  borderRadius: 7,
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
};

const mdInputStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  borderBottom: '1px solid #e2e8e2',
  color: '#0f172a',
  fontFamily: 'inherit',
  fontSize: 12,
  fontWeight: 600,
  padding: '2px 4px',
  width: 140,
  outline: 'none',
};

function ColorSwatch({ color, onChange, title }: { color: string; onChange: (v: string) => void; title: string }) {
  return (
    <div style={{ position: 'relative', cursor: 'pointer' }} title={title}>
      <input type="color" value={color} onChange={e => onChange(e.target.value)}
        style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }} />
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        background: color,
        border: '2.5px solid #1a2540',
        boxShadow: `0 0 8px ${color}55`,
      }} />
    </div>
  );
}

function SidebarTab({ active, onClick, icon, label }: {
  active: boolean; onClick: () => void; icon: React.ReactNode; label: string;
}) {
  return (
    <button onClick={onClick} style={{
      flex: 1,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
      padding: '12px 0',
      fontSize: 12, fontWeight: 700, letterSpacing: '.03em',
      background: active ? 'rgba(22,163,74,.08)' : 'transparent',
      color: active ? '#16a34a' : '#64748b',
      borderBottom: active ? '2px solid #16a34a' : '2px solid transparent',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      transition: 'all .15s',
    }}>
      {icon} {label}
    </button>
  );
}
