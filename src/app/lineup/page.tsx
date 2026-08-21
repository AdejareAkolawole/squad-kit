'use client';

import { useState, useEffect } from 'react';
import { Player, MatchInfo, TacticArrow, TacticZone, TacticText, TacticTool, TacticStyle, TacticZoneStyle, TacticPhase, TacticPhaseData } from './types';
import { ARROW_STYLES, ZONE_STYLES } from './components/TacticsOverlay';
import { FORMATIONS, buildPlayers } from './formations';
import Pitch from './components/Pitch';
import PlayerEditor from './components/PlayerEditor';
import SquadList from './components/SquadList';
import OnboardingModal from './components/OnboardingModal';
import ShareModal from './components/ShareModal';
import ExportPreview from './components/ExportPreview';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  FootballIcon,
  ArrowUpDownIcon,
  PaintBoardIcon,
  Refresh01Icon,
  Calendar04Icon,
  Location01Icon,
  User02Icon,
  Settings01Icon,
  Share01Icon,
  ImageDownloadIcon,
} from '@hugeicons/core-free-icons';
import { decodeState, buildShareUrl } from './utils/shareState';
import type { SharePayload } from './utils/shareState';

const SAVE_KEY = 'squadkit-save';

function loadSaved() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}

// Read once at module init so all lazy initialisers share the same object
let _savedOnce: ReturnType<typeof loadSaved> | undefined;
function getSaved() {
  if (_savedOnce === undefined) _savedOnce = loadSaved();
  return _savedOnce;
}

export default function LineupPage() {
  const [teamName, setTeamName] = useState<string>(() => getSaved()?.teamName ?? 'MY SQUAD');
  const [size, setSize] = useState<number>(() => getSaved()?.size ?? 11);
  const [formation, setFormation] = useState<string>(() => getSaved()?.formation ?? '4-4-2');
  const [kitPrimary, setKitPrimary] = useState<string>(() => getSaved()?.kitPrimary ?? '#16a34a');
  const [kitSecondary, setKitSecondary] = useState<string>(() => getSaved()?.kitSecondary ?? '#ffffff');
  const [players, setPlayers] = useState<Player[]>(() => {
    const s = getSaved();
    return s?.players ?? buildPlayers(s?.size ?? 11, s?.formation ?? '4-4-2');
  });
  const [subs, setSubs] = useState<Player[]>(() => getSaved()?.subs ?? []);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedIsSub, setSelectedIsSub] = useState(false);
  const [matchInfo, setMatchInfo] = useState<MatchInfo>(() => getSaved()?.matchInfo ?? { opponent: '', date: '', venue: '' });
  const [sidebarTab, setSidebarTab] = useState<'editor' | 'squad'>('editor');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mobileView, setMobileView] = useState<'pitch' | 'editor' | 'squad'>('pitch');
  const [showMobileSettings, setShowMobileSettings] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [exportPreview, setExportPreview] = useState<string | null>(null);
  const [exportLoading, setExportLoading] = useState(false);
  const emptyPhase = (): TacticPhaseData => ({ arrows: [], zones: [], texts: [] });
  const [tacticPhases, setTacticPhases] = useState<Record<TacticPhase, TacticPhaseData>>(() => {
    const saved = getSaved();
    // Migrate old flat tactics array
    if (saved?.tactics && !saved?.tacticPhases) {
      return { attack: { arrows: saved.tactics, zones: [], texts: [] }, defend: emptyPhase(), transition: emptyPhase() };
    }
    return saved?.tacticPhases ?? { attack: emptyPhase(), defend: emptyPhase(), transition: emptyPhase() };
  });
  const [tacticPhase, setTacticPhase] = useState<TacticPhase>('attack');
  const [tacticsTool, setTacticsTool] = useState<TacticTool | null>(null);
  const [activeZoneStyle, setActiveZoneStyle] = useState<TacticZoneStyle>('press');
  const [seqMode, setSeqMode] = useState(false);

  useEffect(() => {
    // Load lineup from URL share param
    const params = new URLSearchParams(window.location.search);
    const s = params.get('s');
    if (s) {
      const decoded = decodeState(s);
      if (decoded) {
        setTeamName(decoded.teamName);
        setFormation(decoded.formation);
        setSize(decoded.size);
        setKitPrimary(decoded.kitPrimary);
        setKitSecondary(decoded.kitSecondary);
        setPlayers(decoded.players);
        setSubs(decoded.subs);
        localStorage.setItem('squadkit-onboarded', '1');
        return;
      }
    }
    const seen = localStorage.getItem('squadkit-onboarded');
    if (!seen) setShowOnboarding(true);
  }, []);

  // Auto-save whenever lineup changes
  useEffect(() => {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({ teamName, size, formation, kitPrimary, kitSecondary, players, subs, matchInfo, tacticPhases }));
    } catch { /* storage full — silently ignore */ }
  }, [teamName, size, formation, kitPrimary, kitSecondary, players, subs, matchInfo, tacticPhases]);

  function finishOnboarding(name: string, primary: string, secondary: string) {
    setTeamName(name);
    setKitPrimary(primary);
    setKitSecondary(secondary);
    setShowOnboarding(false);
    localStorage.setItem('squadkit-onboarded', '1');
  }

  const selectedPlayer = selectedIsSub
    ? subs.find(p => p.id === selectedId) ?? null
    : players.find(p => p.id === selectedId) ?? null;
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
    if (updated.isSub) {
      setSubs(prev => prev.map(p => p.id === updated.id ? updated : p));
    } else if (updated.isCaptain && !players.find(p => p.id === updated.id)?.isCaptain) {
      setPlayers(prev => prev.map(p => p.id === updated.id ? updated : { ...p, isCaptain: false }));
    } else {
      setPlayers(prev => prev.map(p => p.id === updated.id ? updated : p));
    }
  }

  function selectPlayer(id: number, isSub = false) {
    if (tacticsTool) return; // ignore taps in tactics mode
    setSelectedId(id);
    setSelectedIsSub(isSub);
    setSidebarTab('editor');
    setMobileView('editor');
  }

  function addSub() {
    if (subs.length >= 9) return;
    const subId = 1000 + subs.length;
    setSubs(prev => [...prev, {
      id: subId, name: '', number: players.length + subs.length + 1,
      role: 'ST – Striker', isCaptain: false, yellowCards: 0,
      redCard: false, isInjured: false, goals: 0, assists: 0,
      x: 50, y: 50, onBench: true, isSub: true,
    }]);
  }

  function removeSub(id: number) {
    setSubs(prev => prev.filter(p => p.id !== id));
    if (selectedId === id) setSelectedId(null);
  }

  function movePlayer(id: number, x: number, y: number) {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, x, y } : p));
  }

  function confirmReset() {
    if (!confirm('Reset all player data?')) return;
    setPlayers(buildPlayers(size, formation));
    setSubs([]);
    setTacticPhases({ attack: emptyPhase(), defend: emptyPhase(), transition: emptyPhase() });
    setMatchInfo({ opponent: '', date: '', venue: '' });
    setSelectedId(null);
  }

  const allPlayers = [...players, ...subs];
  const totalGoals = allPlayers.reduce((a, p) => a + (p.goals || 0), 0);
  const totalAssists = allPlayers.reduce((a, p) => a + (p.assists || 0), 0);

  async function handleExportPng() {
    if (exportLoading) return;
    setExportLoading(true);
    const { exportLineupPng } = await import('./utils/exportPng');
    exportLineupPng({
      teamName,
      formation,
      onPreview: (dataUrl) => { setExportPreview(dataUrl); setExportLoading(false); },
      onError: () => { setExportLoading(false); alert('Export failed — try a screenshot.'); },
    });
  }

  function updatePhase(fn: (p: TacticPhaseData) => TacticPhaseData) {
    setTacticPhases(prev => ({ ...prev, [tacticPhase]: fn(prev[tacticPhase]) }));
  }
  function addArrow(a: TacticArrow)  { updatePhase(p => ({ ...p, arrows: [...p.arrows, a] })); }
  function addZone(z: TacticZone)    { updatePhase(p => ({ ...p, zones:  [...p.zones,  z] })); }
  function addText(t: TacticText)    { updatePhase(p => ({ ...p, texts:  [...p.texts,  t] })); }
  function removeArrow(id: string)   { updatePhase(p => ({ ...p, arrows: p.arrows.filter(x => x.id !== id) })); }
  function removeZone(id: string)    { updatePhase(p => ({ ...p, zones:  p.zones.filter(x => x.id !== id) })); }
  function removeText(id: string)    { updatePhase(p => ({ ...p, texts:  p.texts.filter(x => x.id !== id) })); }
  function clearPhase()              { updatePhase(() => emptyPhase()); }
  function undoPhase()               { updatePhase(p => {
    // Remove last added item across arrows/zones/texts
    const allIds = [...p.arrows.map(x=>({kind:'arrow',id:x.id})),...p.zones.map(x=>({kind:'zone',id:x.id})),...p.texts.map(x=>({kind:'text',id:x.id}))];
    if (!allIds.length) return p;
    const last = allIds[allIds.length - 1];
    return {
      arrows: last.kind==='arrow' ? p.arrows.filter(x=>x.id!==last.id) : p.arrows,
      zones:  last.kind==='zone'  ? p.zones.filter(x=>x.id!==last.id)  : p.zones,
      texts:  last.kind==='text'  ? p.texts.filter(x=>x.id!==last.id)  : p.texts,
    };
  }); }
  const currentPhase = tacticPhases[tacticPhase];
  const nextSeq = currentPhase.arrows.filter(a => a.seq != null).length + 1;

  const sharePayload: SharePayload = { teamName, formation, size, kitPrimary, kitSecondary, players, subs };

  return (
    <>
      <style>{`
        /* Desktop defaults */
        .sq-topbar-controls { display: flex; }
        .sq-topbar-mobile { display: none; }
        .sq-sidebar { display: flex; }
        .sq-matchday { display: flex; }
        .sq-mobile-nav { display: none; }
        .sq-pitch-wrap { display: flex; }
        .sq-mobile-panel { display: none; }
        .sq-built-by { display: flex; }
        .sq-mobile-settings-overlay { display: none; }

        @media (max-width: 767px) {
          /* Hide desktop-only elements */
          .sq-topbar-controls { display: none !important; }
          .sq-topbar-mobile { display: flex !important; }
          .sq-sidebar { display: none !important; }
          .sq-matchday { display: none !important; }
          .sq-built-by { display: none !important; }

          /* Show mobile-only elements */
          .sq-mobile-nav { display: flex !important; }
          .sq-pitch-wrap { display: ${mobileView === 'pitch' ? 'flex' : 'none'} !important; }
          .sq-mobile-panel { display: ${mobileView !== 'pitch' ? 'flex' : 'none'} !important; flex-direction: column; flex: 1; overflow: hidden; background: #fff; }
          .sq-mobile-settings-overlay { display: ${showMobileSettings ? 'flex' : 'none'} !important; }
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
            {/* Brand text — hidden on very small screens via inline class */}
            <div className="sq-brand-text">
              <style>{`@media(max-width:767px){.sq-brand-text{display:none}}`}</style>
              <div style={{ fontFamily: "'Satoshi', system-ui", fontSize: 13, fontWeight: 900, color: '#0f172a', letterSpacing: -.3, lineHeight: 1 }}>SquadKit</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#16a34a', letterSpacing: '.05em', textTransform: 'uppercase', lineHeight: 1.4 }}>Lineup Builder</div>
            </div>
          </div>

          {/* Desktop controls */}
          <div className="sq-topbar-controls" style={{ alignItems: 'center', height: '100%', overflowX: 'auto', flex: 1 }}>
            {/* Team name — desktop */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 14px', borderRight: '1px solid #e2e8e2', height: '100%', flexShrink: 0 }}>
              <input
                style={{
                  fontFamily: "'Satoshi', system-ui",
                  fontSize: 13, letterSpacing: .2, fontWeight: 800,
                  background: 'transparent', border: 'none',
                  borderBottom: '2px solid #16a34a',
                  color: '#0f172a', width: 120, paddingBottom: 2, outline: 'none',
                }}
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                maxLength={18}
                placeholder="YOUR TEAM"
              />
            </div>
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
            {/* Export PNG */}
            <div style={{ padding: '0 6px', flexShrink: 0 }}>
              <button onClick={handleExportPng} disabled={exportLoading} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 12px', borderRadius: 7,
                border: '1px solid #e2e8e2',
                background: 'transparent', color: exportLoading ? '#94a3b8' : '#64748b',
                fontSize: 11, fontWeight: 700, cursor: exportLoading ? 'default' : 'pointer',
                fontFamily: 'inherit',
              }}>
                <HugeiconsIcon icon={ImageDownloadIcon} size={12} strokeWidth={2.5} /> {exportLoading ? 'Exporting…' : 'Export PNG'}
              </button>
            </div>
            {/* Share */}
            <div style={{ padding: '0 12px 0 0', flexShrink: 0 }}>
              <button onClick={() => setShowShare(true)} style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 14px', borderRadius: 7,
                border: 'none',
                background: '#16a34a', color: '#fff',
                fontSize: 11, fontWeight: 700, cursor: 'pointer',
                fontFamily: 'inherit',
              }}>
                <HugeiconsIcon icon={Share01Icon} size={12} strokeWidth={2.5} color="#fff" /> Share
              </button>
            </div>
          </div>

          {/* ── MOBILE topbar right side ── */}
          <div className="sq-topbar-mobile" style={{ flex: 1, alignItems: 'center', gap: 10, padding: '0 12px' }}>
            <input
              style={{
                fontFamily: "'Satoshi', system-ui",
                fontSize: 14, fontWeight: 800,
                background: 'transparent',
                border: 'none',
                borderBottom: '2px solid #16a34a',
                color: '#0f172a', flex: 1, paddingBottom: 2, outline: 'none',
                minWidth: 0,
              }}
              value={teamName}
              onChange={e => setTeamName(e.target.value)}
              maxLength={18}
              placeholder="YOUR TEAM"
            />
            {/* Formation badge — read-only indicator */}
            <div style={{
              padding: '4px 9px', borderRadius: 7,
              background: 'rgba(22,163,74,.1)',
              border: '1.5px solid rgba(22,163,74,.3)',
              fontSize: 11, fontWeight: 900, color: '#16a34a',
              whiteSpace: 'nowrap', letterSpacing: .2, flexShrink: 0,
            }}>
              {formation}
            </div>
            {/* Settings button — labelled for clarity */}
            <button
              onClick={() => setShowMobileSettings(s => !s)}
              style={{
                height: 34, paddingLeft: 10, paddingRight: 12, borderRadius: 9,
                background: showMobileSettings ? '#16a34a' : '#f8faf8',
                border: `1.5px solid ${showMobileSettings ? '#16a34a' : '#e2e8e2'}`,
                display: 'flex', alignItems: 'center', gap: 5,
                cursor: 'pointer', flexShrink: 0,
                color: showMobileSettings ? '#fff' : '#64748b',
                fontSize: 11, fontWeight: 700, fontFamily: 'inherit',
              }}
            >
              <HugeiconsIcon icon={Settings01Icon} size={14} strokeWidth={2} color={showMobileSettings ? '#fff' : '#64748b'} />
              Settings
            </button>
          </div>
        </div>

        {/* ── MOBILE SETTINGS DRAWER ── */}
        <div
          className="sq-mobile-settings-overlay"
          style={{
            position: 'absolute', top: 58, left: 0, right: 0, zIndex: 50,
            background: '#fff',
            borderBottom: '1px solid #e2e8e2',
            boxShadow: '0 8px 32px rgba(0,0,0,.12)',
            flexDirection: 'column',
            gap: 0,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: '#e2e8e2' }}>
            {/* Players */}
            <div style={{ background: '#fff', padding: '14px 16px' }}>
              <div style={labelStyle}>Players</div>
              <select style={{ ...selectStyle, width: '100%', marginTop: 6 }} value={size} onChange={e => { changeSize(Number(e.target.value)); setShowMobileSettings(false); }}>
                {[4,5,6,7,8,9,10,11].map(n => <option key={n} value={n}>{n}v{n}</option>)}
              </select>
            </div>
            {/* Formation */}
            <div style={{ background: '#fff', padding: '14px 16px' }}>
              <div style={labelStyle}>Formation</div>
              <select style={{ ...selectStyle, width: '100%', marginTop: 6, fontWeight: 800 }} value={formation} onChange={e => { changeFormation(e.target.value); setShowMobileSettings(false); }}>
                {availableFormations.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
          {/* Kit colours */}
          <div style={{ background: '#fff', padding: '12px 16px', borderTop: '1px solid #e2e8e2', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={labelStyle}>Kit colours</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ColorSwatch color={kitPrimary} onChange={setKitPrimary} title="Primary" />
              <span style={{ fontSize: 11, color: '#94a3b8' }}>Primary</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ColorSwatch color={kitSecondary} onChange={setKitSecondary} title="Secondary" />
              <span style={{ fontSize: 11, color: '#94a3b8' }}>Secondary</span>
            </div>
          </div>
          {/* Share + Export row */}
          <div style={{ padding: '0 16px 0', display: 'flex', gap: 10, borderTop: '1px solid #e2e8e2', paddingTop: 12 }}>
            <button onClick={() => { setShowMobileSettings(false); setShowShare(true); }} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              background: '#16a34a', color: '#fff', border: 'none',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <HugeiconsIcon icon={Share01Icon} size={13} strokeWidth={2.5} color="#fff" /> Share
            </button>
            <button onClick={() => { setShowMobileSettings(false); handleExportPng(); }} disabled={exportLoading} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              border: '1px solid #e2e8e2',
              background: '#f8faf8', color: exportLoading ? '#94a3b8' : '#0f172a',
              fontSize: 12, fontWeight: 700, cursor: exportLoading ? 'default' : 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <HugeiconsIcon icon={ImageDownloadIcon} size={13} strokeWidth={2.5} /> {exportLoading ? 'Exporting…' : 'Export PNG'}
            </button>
          </div>
          {/* Reset + Done */}
          <div style={{ padding: '10px 16px', display: 'flex', gap: 10 }}>
            <button onClick={() => { confirmReset(); setShowMobileSettings(false); }} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              border: '1px solid #e2e8e2',
              background: '#f8faf8', color: '#64748b',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <HugeiconsIcon icon={Refresh01Icon} size={13} strokeWidth={2.5} /> Reset Squad
            </button>
            <button onClick={() => setShowMobileSettings(false)} style={{
              flex: 1, padding: '10px', borderRadius: 8,
              background: '#0f172a', color: '#fff',
              border: 'none',
              fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
            }}>
              Done
            </button>
          </div>
          {/* Built by — mobile only */}
          <div style={{ borderTop: '1px solid #e2e8e2', padding: '10px 16px', display: 'flex', justifyContent: 'center' }}>
            <a
              href="https://adejareakolawle.click"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontSize: 11, fontWeight: 700, color: '#16a34a',
                textDecoration: 'none', letterSpacing: '.04em',
              }}
            >
              ⚡ Built by <span style={{ color: '#0f172a' }}>codewithadejare</span>
            </a>
          </div>
        </div>

        {/* Overlay backdrop */}
        {showMobileSettings && (
          <div
            onClick={() => setShowMobileSettings(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 45, background: 'rgba(0,0,0,.2)' }}
          />
        )}

        {/* ── MAIN ── */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0, position: 'relative' }}>

          {/* Pitch */}
          <div className="sq-pitch-wrap" style={{ flex: 1, minWidth: 0, overflow: 'hidden', position: 'relative' }}>
            <Pitch
              players={players} subs={subs} selectedId={selectedId}
              formation={formation} kitPrimary={kitPrimary} kitSecondary={kitSecondary}
              onSelect={selectPlayer} onMove={movePlayer} onAddSub={addSub} onRemoveSub={removeSub}
              phaseData={currentPhase}
              tacticsTool={tacticsTool} activeZoneStyle={activeZoneStyle}
              seqMode={seqMode} nextSeq={nextSeq}
              onAddArrow={addArrow} onAddZone={addZone} onAddText={addText}
              onRemoveArrow={removeArrow} onRemoveZone={removeZone} onRemoveText={removeText}
            />

            {/* ── TACTICS TOOLBAR ── */}
            <div style={{ position: 'absolute', top: 10, right: 10, zIndex: 60, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
              {/* Toggle */}
              <button onClick={() => setTacticsTool(t => t ? null : 'run')} style={{
                display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 20,
                background: tacticsTool ? '#16a34a' : 'rgba(0,0,0,.7)',
                backdropFilter: 'blur(8px)',
                border: `1.5px solid ${tacticsTool ? '#4ade80' : 'rgba(255,255,255,.22)'}`,
                color: '#fff', fontSize: 11, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                boxShadow: '0 2px 12px rgba(0,0,0,.5)',
              }}>⚔️ {tacticsTool ? 'Done' : 'Tactics'}</button>

              {tacticsTool && (
                <div style={{
                  background: 'rgba(5,15,10,.88)', backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,.12)', borderRadius: 14,
                  padding: '10px', display: 'flex', flexDirection: 'column', gap: 6,
                  boxShadow: '0 8px 32px rgba(0,0,0,.6)', minWidth: 160,
                }}>
                  {/* Phase selector */}
                  <div style={{ fontSize: 8, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginBottom: 2 }}>Phase</div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {([['attack','⚽','#16a34a'],['defend','🛡️','#3b82f6'],['transition','⚡','#f97316']] as const).map(([ph, emoji, col]) => (
                      <button key={ph} onClick={() => setTacticPhase(ph as TacticPhase)} style={{
                        flex: 1, padding: '5px 2px', borderRadius: 7, border: `1.5px solid ${tacticPhase === ph ? col : 'rgba(255,255,255,.1)'}`,
                        background: tacticPhase === ph ? `${col}22` : 'transparent',
                        color: tacticPhase === ph ? col : 'rgba(255,255,255,.5)',
                        fontSize: 10, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'center',
                      }}>{emoji}</button>
                    ))}
                  </div>

                  {/* Arrow tools */}
                  <div style={{ fontSize: 8, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginTop: 2 }}>Arrows</div>
                  {(Object.entries(ARROW_STYLES) as [TacticStyle, typeof ARROW_STYLES[TacticStyle]][]).map(([key, s]) => (
                    <button key={key} onClick={() => setTacticsTool(key)} style={{
                      display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderRadius: 8,
                      border: `1px solid ${tacticsTool === key ? s.color : 'transparent'}`,
                      background: tacticsTool === key ? `${s.color}18` : 'transparent',
                      cursor: 'pointer', fontFamily: 'inherit', color: '#fff',
                      fontSize: 11, fontWeight: tacticsTool === key ? 800 : 400, width: '100%', textAlign: 'left',
                    }}>
                      <span style={{ width: 22, height: 2.5, borderRadius: 2, display: 'inline-block', flexShrink: 0, background: s.dash ? 'transparent' : s.color, border: s.dash ? `1.5px dashed ${s.color}` : 'none' }} />
                      {s.emoji} {s.label}
                    </button>
                  ))}

                  {/* Zone tools */}
                  <div style={{ fontSize: 8, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginTop: 2 }}>Zones</div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {(['zone-circle', 'zone-rect'] as const).map(t => (
                      <button key={t} onClick={() => setTacticsTool(t)} style={{
                        flex: 1, padding: '6px 4px', borderRadius: 8,
                        border: `1px solid ${tacticsTool === t ? '#fff' : 'rgba(255,255,255,.15)'}`,
                        background: tacticsTool === t ? 'rgba(255,255,255,.12)' : 'transparent',
                        color: '#fff', fontSize: 11, fontWeight: tacticsTool === t ? 800 : 400,
                        cursor: 'pointer', fontFamily: 'inherit',
                      }}>{t === 'zone-circle' ? '⬤ Circle' : '▬ Rect'}</button>
                    ))}
                  </div>
                  {/* Zone color */}
                  {(tacticsTool === 'zone-circle' || tacticsTool === 'zone-rect') && (
                    <div style={{ display: 'flex', gap: 4 }}>
                      {(Object.entries(ZONE_STYLES) as [TacticZoneStyle, typeof ZONE_STYLES[TacticZoneStyle]][]).map(([k, zs]) => (
                        <button key={k} onClick={() => setActiveZoneStyle(k)} title={zs.label} style={{
                          flex: 1, height: 18, borderRadius: 5,
                          background: zs.fill, border: `2px solid ${activeZoneStyle === k ? zs.color : 'transparent'}`,
                          cursor: 'pointer',
                        }} />
                      ))}
                    </div>
                  )}

                  {/* Text tool */}
                  <button onClick={() => setTacticsTool('text')} style={{
                    padding: '6px 8px', borderRadius: 8,
                    border: `1px solid ${tacticsTool === 'text' ? '#fff' : 'rgba(255,255,255,.15)'}`,
                    background: tacticsTool === 'text' ? 'rgba(255,255,255,.12)' : 'transparent',
                    color: '#fff', fontSize: 11, fontWeight: tacticsTool === 'text' ? 800 : 400,
                    cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                  }}>🔤 Text Label</button>

                  {/* Sequence toggle */}
                  <button onClick={() => setSeqMode(s => !s)} style={{
                    padding: '6px 8px', borderRadius: 8,
                    border: `1px solid ${seqMode ? '#fbbf24' : 'rgba(255,255,255,.15)'}`,
                    background: seqMode ? 'rgba(251,191,36,.12)' : 'transparent',
                    color: seqMode ? '#fbbf24' : 'rgba(255,255,255,.5)',
                    fontSize: 11, fontWeight: seqMode ? 800 : 400,
                    cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
                  }}>🔢 Number sequence {seqMode ? `(next: ${nextSeq})` : '(off)'}</button>

                  {/* Undo / Clear */}
                  <div style={{ display: 'flex', gap: 6, borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 8, marginTop: 2 }}>
                    <button onClick={undoPhase} style={{ flex: 1, padding: '6px 0', borderRadius: 7, border: '1px solid rgba(255,255,255,.12)', background: 'transparent', color: 'rgba(255,255,255,.6)', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>↩ Undo</button>
                    <button onClick={clearPhase} style={{ flex: 1, padding: '6px 0', borderRadius: 7, border: '1px solid rgba(239,68,68,.35)', background: 'rgba(239,68,68,.1)', color: '#f87171', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>🗑 Clear</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Desktop sidebar */}
          <div className="sq-sidebar" style={{
            width: 308, minWidth: 290,
            background: '#ffffff',
            borderLeft: '1px solid #e2e8e2',
            flexDirection: 'column',
            overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', flexShrink: 0, borderBottom: '1px solid #e2e8e2' }}>
              <SidebarTab active={sidebarTab === 'editor'} onClick={() => setSidebarTab('editor')}
                icon={<HugeiconsIcon icon={FootballIcon} size={14} strokeWidth={2} />} label="Player" />
              <SidebarTab active={sidebarTab === 'squad'} onClick={() => setSidebarTab('squad')}
                icon={<HugeiconsIcon icon={User02Icon} size={14} strokeWidth={2} />} label={`Squad (${players.length + subs.length})`} />
            </div>
            <div style={{ flex: 1, overflowY: 'auto', scrollbarWidth: 'thin', scrollbarColor: '#e2e8e2 transparent' }}>
              {sidebarTab === 'editor'
                ? <PlayerEditor player={selectedPlayer} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onChange={updatePlayer} />
                : <SquadList players={players} subs={subs} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={selectPlayer} onRemoveSub={removeSub} />
              }
            </div>
          </div>

          {/* Mobile panel */}
          <div className="sq-mobile-panel">
            <div style={{ display: 'flex', flexShrink: 0, borderBottom: '1px solid #e2e8e2' }}>
              <SidebarTab active={mobileView === 'editor'} onClick={() => setMobileView('editor')}
                icon={<HugeiconsIcon icon={FootballIcon} size={14} strokeWidth={2} />} label="Player" />
              <SidebarTab active={mobileView === 'squad'} onClick={() => setMobileView('squad')}
                icon={<HugeiconsIcon icon={User02Icon} size={14} strokeWidth={2} />} label={`Squad (${players.length + subs.length})`} />
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {mobileView === 'editor'
                ? <PlayerEditor player={selectedPlayer} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onChange={updatePlayer} />
                : <SquadList players={players} subs={subs} selectedId={selectedId} kitPrimary={kitPrimary} kitSecondary={kitSecondary} onSelect={(id, isSub) => { selectPlayer(id, isSub); }} onRemoveSub={removeSub} />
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
            { view: 'pitch' as const, icon: <HugeiconsIcon icon={FootballIcon} size={20} strokeWidth={2} />, label: 'Pitch' },
            { view: 'editor' as const, icon: <HugeiconsIcon icon={PaintBoardIcon} size={20} strokeWidth={2} />, label: 'Player' },
            { view: 'squad' as const, icon: <HugeiconsIcon icon={User02Icon} size={20} strokeWidth={2} />, label: 'Squad' },
          ]).map(tab => (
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
                fontSize: 10, fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase',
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

        {showShare && <ShareModal payload={sharePayload} onClose={() => setShowShare(false)} />}
        {exportPreview && <ExportPreview dataUrl={exportPreview} teamName={teamName} onClose={() => setExportPreview(null)} />}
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
    <div style={{ position: 'relative', cursor: 'pointer', flexShrink: 0 }} title={title}>
      <input type="color" value={color} onChange={e => onChange(e.target.value)}
        style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }} />
      <div style={{
        width: 26, height: 26, borderRadius: '50%',
        background: color,
        border: '2.5px solid #d1d5db',
        boxShadow: `0 0 6px ${color}55`,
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
