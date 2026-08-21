'use client';

import { useState } from 'react';
import { SharePayload, buildShareUrl } from '../utils/shareState';

interface Props {
  payload: SharePayload;
  onClose: () => void;
}

type Tab = 'link' | 'code';

export default function ShareModal({ payload, onClose }: Props) {
  const [tab, setTab] = useState<Tab>('link');
  const [copied, setCopied] = useState(false);
  const [code, setCode] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [codeLoading, setCodeLoading] = useState(false);
  const [codeError, setCodeError] = useState('');

  const shareUrl = buildShareUrl(payload);

  function copyLink() {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  async function generateCode() {
    setCodeLoading(true);
    setCodeError('');
    try {
      const res = await fetch('/api/squad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.code) setCode(data.code);
      else setCodeError('Failed to generate code. Try the link instead.');
    } catch {
      setCodeError('Network error. Try the link instead.');
    } finally {
      setCodeLoading(false);
    }
  }

  function openCode() {
    const c = codeInput.trim().toUpperCase();
    if (c.length < 4) return;
    window.open(`/lineup/view?code=${c}`, '_blank');
  }

  return (
    <div
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff', borderRadius: 16, width: '100%', maxWidth: 400,
          overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,.3)',
          fontFamily: "'Satoshi', system-ui, sans-serif",
        }}
      >
        {/* Header */}
        <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#0f172a' }}>Share Lineup</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 18, cursor: 'pointer', color: '#94a3b8', lineHeight: 1, padding: 4 }}>×</button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', margin: '14px 20px 0', background: '#f0f4f0', borderRadius: 8, padding: 3, gap: 2 }}>
          {(['link', 'code'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1, padding: '7px 0', borderRadius: 6, border: 'none',
                background: tab === t ? '#fff' : 'transparent',
                color: tab === t ? '#16a34a' : '#64748b',
                fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit',
                boxShadow: tab === t ? '0 1px 4px rgba(0,0,0,.08)' : 'none',
                transition: 'all .15s',
              }}
            >
              {t === 'link' ? '🔗 Share Link' : '🔑 Team Code'}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ padding: 20 }}>
          {tab === 'link' && (
            <>
              <p style={{ margin: '0 0 12px', fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>
                Share this link — anyone can view your lineup. Works on WhatsApp, Twitter, everywhere.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  readOnly
                  value={shareUrl}
                  style={{
                    flex: 1, padding: '9px 12px', borderRadius: 8, border: '1.5px solid #e2e8e2',
                    fontSize: 11, color: '#64748b', background: '#f8faf8',
                    fontFamily: 'inherit', outline: 'none',
                  }}
                  onClick={e => (e.target as HTMLInputElement).select()}
                />
                <button
                  onClick={copyLink}
                  style={{
                    padding: '9px 16px', borderRadius: 8, border: 'none',
                    background: copied ? '#16a34a' : '#0f172a',
                    color: '#fff', fontSize: 12, fontWeight: 700,
                    cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0,
                    transition: 'background .2s',
                  }}
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>
            </>
          )}

          {tab === 'code' && (
            <>
              <p style={{ margin: '0 0 12px', fontSize: 12, color: '#64748b', lineHeight: 1.5 }}>
                Generate a 6-character team code your players can enter to view the lineup.
              </p>

              {!code ? (
                <button
                  onClick={generateCode}
                  disabled={codeLoading}
                  style={{
                    width: '100%', padding: '12px', borderRadius: 8, border: 'none',
                    background: codeLoading ? '#e2e8e2' : '#16a34a',
                    color: codeLoading ? '#94a3b8' : '#fff',
                    fontSize: 13, fontWeight: 700, cursor: codeLoading ? 'default' : 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {codeLoading ? 'Generating…' : '⚡ Generate Team Code'}
                </button>
              ) : (
                <div style={{ textAlign: 'center', padding: '8px 0' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 6 }}>Your team code</div>
                  <div style={{
                    fontSize: 38, fontWeight: 900, letterSpacing: 10,
                    color: '#0f172a', fontVariantNumeric: 'tabular-nums',
                  }}>
                    {code}
                  </div>
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 6 }}>Share this code with your players</div>
                </div>
              )}

              {codeError && <div style={{ marginTop: 8, fontSize: 11, color: '#ef4444' }}>{codeError}</div>}

              {/* Enter a code */}
              <div style={{ marginTop: 20, borderTop: '1px solid #e2e8e2', paddingTop: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', marginBottom: 8, letterSpacing: '.06em', textTransform: 'uppercase' }}>Got a code?</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    placeholder="Enter code…"
                    value={codeInput}
                    onChange={e => setCodeInput(e.target.value.toUpperCase())}
                    maxLength={6}
                    style={{
                      flex: 1, padding: '9px 12px', borderRadius: 8, border: '1.5px solid #e2e8e2',
                      fontSize: 15, fontWeight: 800, letterSpacing: 4, textTransform: 'uppercase',
                      fontFamily: 'inherit', outline: 'none', color: '#0f172a',
                    }}
                    onKeyDown={e => e.key === 'Enter' && openCode()}
                  />
                  <button
                    onClick={openCode}
                    style={{
                      padding: '9px 16px', borderRadius: 8, border: 'none',
                      background: '#0f172a', color: '#fff',
                      fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
                    }}
                  >
                    View
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
