'use client';

import { useEffect, useState } from 'react';
import { SharePayload } from '../utils/shareState';

interface Props {
  payload: SharePayload;
  onClose: () => void;
}

function shortUrl(code: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://squad-kit.vercel.app';
  return `${origin}/lineup/view?code=${code}`;
}

export default function ShareModal({ payload, onClose }: Props) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [codeInput, setCodeInput] = useState('');

  // Auto-generate code when modal opens
  useEffect(() => {
    fetch('/api/squad', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(r => r.json())
      .then(data => {
        if (data.code) setCode(data.code);
        else setError('Could not generate link.');
      })
      .catch(() => setError('Network error — check connection.'))
      .finally(() => setLoading(false));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const url = code ? shortUrl(code) : '';

  function copy() {
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function openCode() {
    const c = codeInput.trim().toUpperCase();
    if (c.length < 3) return;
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
          background: '#fff', borderRadius: 16, width: '100%', maxWidth: 380,
          overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,.3)',
          fontFamily: "'Satoshi', system-ui, sans-serif",
        }}
      >
        {/* Header */}
        <div style={{ padding: '18px 20px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #e2e8e2' }}>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#0f172a' }}>Share Lineup</div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: '#94a3b8', lineHeight: 1, padding: 4 }}>×</button>
        </div>

        <div style={{ padding: '18px 20px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '24px 0', color: '#94a3b8', fontSize: 13 }}>
              Saving lineup…
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: '12px 0', color: '#ef4444', fontSize: 13 }}>{error}</div>
          ) : (
            <>
              {/* Short URL row */}
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 8 }}>
                Share link
              </div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                <input
                  readOnly
                  value={url}
                  onClick={e => (e.target as HTMLInputElement).select()}
                  style={{
                    flex: 1, padding: '10px 12px', borderRadius: 8,
                    border: '1.5px solid #e2e8e2', fontSize: 12, color: '#0f172a',
                    background: '#f8faf8', fontFamily: 'inherit', outline: 'none',
                    fontWeight: 600,
                  }}
                />
                <button
                  onClick={copy}
                  style={{
                    padding: '10px 16px', borderRadius: 8, border: 'none',
                    background: copied ? '#16a34a' : '#0f172a',
                    color: '#fff', fontSize: 12, fontWeight: 700,
                    cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0,
                    transition: 'background .2s',
                  }}
                >
                  {copied ? '✓ Copied' : 'Copy'}
                </button>
              </div>

              {/* Team code */}
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 8 }}>
                Or share code
              </div>
              <div style={{
                background: '#f0f4f0', borderRadius: 10, padding: '14px 16px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: 8, color: '#0f172a', fontVariantNumeric: 'tabular-nums' }}>
                  {code}
                </div>
                <div style={{ fontSize: 10, color: '#64748b', lineHeight: 1.5, textAlign: 'right', maxWidth: 100 }}>
                  Players enter this code to view your lineup
                </div>
              </div>
            </>
          )}

          {/* Divider */}
          <div style={{ borderTop: '1px solid #e2e8e2', margin: '18px 0 14px' }} />

          {/* Enter a code */}
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: '#94a3b8', marginBottom: 8 }}>
            Got a code?
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              placeholder="Enter code…"
              value={codeInput}
              onChange={e => setCodeInput(e.target.value.toUpperCase())}
              maxLength={12}
              style={{
                flex: 1, padding: '10px 12px', borderRadius: 8, border: '1.5px solid #e2e8e2',
                fontSize: 16, fontWeight: 800, letterSpacing: 5, textTransform: 'uppercase',
                fontFamily: 'inherit', outline: 'none', color: '#0f172a',
              }}
              onKeyDown={e => e.key === 'Enter' && openCode()}
            />
            <button
              onClick={openCode}
              style={{
                padding: '10px 16px', borderRadius: 8, border: 'none',
                background: '#0f172a', color: '#fff',
                fontSize: 12, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
