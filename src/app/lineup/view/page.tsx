'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { SharePayload, decodeState } from '../utils/shareState';
import { buildPlayers } from '../formations';
import Pitch from '../components/Pitch';
import SquadList from '../components/SquadList';

export default function ViewLineupPage() {
  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100dvh', background: '#0f2318', color: '#fff', fontFamily: 'Satoshi, system-ui' }}>
        Loading lineup…
      </div>
    }>
      <ViewLineup />
    </Suspense>
  );
}

function ViewLineup() {
  const params = useSearchParams();
  const [squad, setSquad] = useState<SharePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const code = params.get('code');
    const s = params.get('s');

    if (s) {
      // Decode from URL state
      const decoded = decodeState(s);
      if (decoded) {
        setSquad(decoded);
      } else {
        setError('Invalid share link.');
      }
      setLoading(false);
      return;
    }

    if (code) {
      fetch(`/api/squad?code=${encodeURIComponent(code)}`)
        .then(r => r.json())
        .then(data => {
          if (data.error) { setError('Team code not found.'); return; }
          setSquad(data as SharePayload);
        })
        .catch(() => setError('Failed to load lineup.'))
        .finally(() => setLoading(false));
      return;
    }

    setError('No lineup specified.');
    setLoading(false);
  }, [params]);

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100dvh', background: '#0f2318', color: '#fff', fontFamily: 'Satoshi, system-ui' }}>
      Loading lineup…
    </div>
  );

  if (error || !squad) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100dvh', background: '#0f2318', color: '#fff', fontFamily: 'Satoshi, system-ui', gap: 12 }}>
      <div style={{ fontSize: 40 }}>😕</div>
      <div style={{ fontWeight: 700 }}>{error || 'Lineup not found'}</div>
      <a href="/lineup" style={{ color: '#4ade80', fontSize: 13 }}>→ Build your own</a>
    </div>
  );

  const players = squad.players ?? buildPlayers(squad.size ?? 11, squad.formation);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', background: '#f0f4f0', fontFamily: 'Satoshi, system-ui' }}>
      {/* Header */}
      <div style={{ height: 52, background: '#fff', borderBottom: '1px solid #e2e8e2', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, flexShrink: 0 }}>
        <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg,#16a34a,#14532d)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14 }}>⚽</span>
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 900, color: '#0f172a' }}>{squad.teamName || 'SQUAD'}</div>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#16a34a', letterSpacing: '.06em', textTransform: 'uppercase' }}>{squad.formation} · View only</div>
        </div>
        <a
          href="/lineup"
          style={{
            marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: '#fff',
            background: '#16a34a', padding: '5px 12px', borderRadius: 7,
            textDecoration: 'none', letterSpacing: '.04em',
          }}
        >
          Build yours →
        </a>
      </div>

      {/* Body */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <Pitch
            players={players}
            subs={squad.subs ?? []}
            selectedId={null}
            formation={squad.formation}
            kitPrimary={squad.kitPrimary}
            kitSecondary={squad.kitSecondary}
            onSelect={() => {}}
            onMove={() => {}}
            onAddSub={() => {}}
            onRemoveSub={() => {}}
            phaseData={{ arrows: [], zones: [], texts: [] }}
            tacticsTool={null}
            activeZoneStyle="press"
            seqMode={false}
            nextSeq={1}
            onAddArrow={() => {}}
            onAddZone={() => {}}
            onAddText={() => {}}
            onRemoveArrow={() => {}}
            onRemoveZone={() => {}}
            onRemoveText={() => {}}
          />
        </div>
        <div style={{ width: 280, borderLeft: '1px solid #e2e8e2', background: '#fff', overflowY: 'auto', flexShrink: 0 }}>
          <SquadList
            players={players}
            subs={squad.subs ?? []}
            selectedId={null}
            kitPrimary={squad.kitPrimary}
            kitSecondary={squad.kitSecondary}
            onSelect={() => {}}
            onRemoveSub={() => {}}
          />
        </div>
      </div>

      {/* Watermark */}
      <div style={{ height: 36, background: '#fff', borderTop: '1px solid #e2e8e2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <a href="https://adejareakolawle.click" style={{ fontSize: 10, fontWeight: 700, color: '#16a34a', textDecoration: 'none', letterSpacing: '.04em' }}>
          ⚡ Built by <span style={{ color: '#0f172a' }}>codewithadejare</span> · SquadKit
        </a>
      </div>
    </div>
  );
}
