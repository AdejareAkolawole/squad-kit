'use client';

import { useState } from 'react';

interface Props {
  onDone: (teamName: string, primary: string, secondary: string) => void;
}

export default function OnboardingModal({ onDone }: Props) {
  const [step, setStep] = useState(0);
  const [teamName, setTeamName] = useState('');
  const [primary, setPrimary] = useState('#16a34a');
  const [secondary, setSecondary] = useState('#ffffff');

  function finish() {
    onDone(teamName.trim() || 'MY SQUAD', primary, secondary);
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,.45)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Satoshi', system-ui, sans-serif",
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 20,
        padding: '40px 44px',
        width: 420,
        maxWidth: '92vw',
        boxShadow: '0 24px 80px rgba(0,0,0,.2)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Green accent top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #16a34a, #4ade80)' }} />

        {step === 0 && (
          <>
            <div style={{ marginBottom: 28 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: 'linear-gradient(135deg, #16a34a, #14532d)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20, boxShadow: '0 4px 20px rgba(22,163,74,.3)',
              }}>
                <span style={{ fontSize: 24 }}>⚽</span>
              </div>
              <h1 style={{ fontSize: 26, fontWeight: 900, color: '#0f172a', margin: '0 0 8px', letterSpacing: -.5 }}>
                Welcome to SquadKit
              </h1>
              <p style={{ fontSize: 14, color: '#64748b', margin: 0, lineHeight: 1.6 }}>
                Build formations, set your lineup, track stats — all free. Let&apos;s set up your team first.
              </p>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: 8 }}>
                Team Name
              </label>
              <input
                autoFocus
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 10,
                  border: '1.5px solid #e2e8e2', fontSize: 16, fontWeight: 700,
                  fontFamily: 'inherit', color: '#0f172a', outline: 'none',
                  boxSizing: 'border-box', transition: 'border-color .15s',
                  background: '#f8faf8',
                }}
                placeholder="e.g. FC Warriors"
                value={teamName}
                onChange={e => setTeamName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && setStep(1)}
                onFocus={e => (e.target.style.borderColor = '#16a34a')}
                onBlur={e => (e.target.style.borderColor = '#e2e8e2')}
                maxLength={22}
              />
            </div>

            <button
              onClick={() => setStep(1)}
              style={{
                width: '100%', padding: '13px', borderRadius: 10,
                background: 'linear-gradient(135deg, #16a34a, #15803d)',
                color: '#fff', fontSize: 15, fontWeight: 800,
                border: 'none', cursor: 'pointer', letterSpacing: '.02em',
                boxShadow: '0 4px 16px rgba(22,163,74,.35)',
                transition: 'opacity .15s',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.opacity = '.88')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.opacity = '1')}
            >
              Next →
            </button>
          </>
        )}

        {step === 1 && (
          <>
            <div style={{ marginBottom: 28 }}>
              <button onClick={() => setStep(0)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: 13, fontWeight: 700, padding: '0 0 16px', fontFamily: 'inherit' }}>
                ← Back
              </button>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: '#0f172a', margin: '0 0 8px', letterSpacing: -.4 }}>
                Pick Your Kit Colors
              </h2>
              <p style={{ fontSize: 14, color: '#64748b', margin: 0, lineHeight: 1.6 }}>
                Choose the jersey colors for your squad. You can change these anytime.
              </p>
            </div>

            <div style={{ display: 'flex', gap: 20, marginBottom: 32 }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: 10 }}>
                  Primary
                </label>
                <div style={{ position: 'relative', width: '100%', height: 80, borderRadius: 12, background: primary, border: '2px solid #e2e8e2', overflow: 'hidden', cursor: 'pointer' }}>
                  <input type="color" value={primary} onChange={e => setPrimary(e.target.value)}
                    style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }} />
                  <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.8)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    tap to change
                  </div>
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: 10 }}>
                  Secondary
                </label>
                <div style={{ position: 'relative', width: '100%', height: 80, borderRadius: 12, background: secondary, border: '2px solid #e2e8e2', overflow: 'hidden', cursor: 'pointer' }}>
                  <input type="color" value={secondary} onChange={e => setSecondary(e.target.value)}
                    style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }} />
                  <div style={{ position: 'absolute', bottom: 6, left: 0, right: 0, textAlign: 'center', fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.3)', textTransform: 'uppercase', letterSpacing: 1 }}>
                    tap to change
                  </div>
                </div>
              </div>
            </div>

            {/* Jersey preview */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
              <svg width="72" height="64" viewBox="0 0 48 42" fill="none">
                <path d="M0,9 L10,2 L15,11 L9,14 L9,38 L0,38Z" fill={primary} />
                <path d="M48,9 L38,2 L33,11 L39,14 L39,38 L48,38Z" fill={primary} />
                <path d="M10,2 Q14,0 20,7 Q22,9 24,9 Q26,9 28,7 Q34,0 38,2 L39,14 L39,38 L9,38 L9,14Z" fill={primary} />
                <path d="M20,7 Q22,13 24,13 Q26,13 28,7" fill="none" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" />
                <text x="24" y="30" textAnchor="middle" dominantBaseline="middle" fill={secondary}
                  fontSize="14" fontWeight="900" fontFamily="system-ui">10</text>
              </svg>
            </div>

            <button
              onClick={finish}
              style={{
                width: '100%', padding: '13px', borderRadius: 10,
                background: 'linear-gradient(135deg, #16a34a, #15803d)',
                color: '#fff', fontSize: 15, fontWeight: 800,
                border: 'none', cursor: 'pointer', letterSpacing: '.02em',
                boxShadow: '0 4px 16px rgba(22,163,74,.35)',
              }}
            >
              Build My Squad ⚽
            </button>
          </>
        )}

        <p style={{ textAlign: 'center', marginTop: 20, marginBottom: 0, fontSize: 11, color: '#94a3b8' }}>
          Free forever. No account needed.
        </p>
      </div>
    </div>
  );
}
