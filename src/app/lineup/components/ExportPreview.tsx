'use client';

interface Props {
  dataUrl: string;
  teamName: string;
  onClose: () => void;
}

function isMobile() {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

export default function ExportPreview({ dataUrl, teamName, onClose }: Props) {
  const filename = `${(teamName || 'squadkit').toLowerCase().replace(/\s+/g, '-')}-lineup.png`;
  const mobile = typeof navigator !== 'undefined' && isMobile();

  function download() {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    a.click();
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 300,
        background: 'rgba(0,0,0,.85)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: 16, gap: 14,
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ display: 'contents' }}>
        {/* Image */}
        <img
          src={dataUrl}
          alt="lineup"
          style={{
            maxWidth: '100%', maxHeight: 'calc(100dvh - 120px)',
            borderRadius: 8, display: 'block',
            boxShadow: '0 8px 40px rgba(0,0,0,.6)',
          }}
        />

        {/* Actions */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {mobile ? (
            <div style={{
              fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.7)',
              fontFamily: 'system-ui', textAlign: 'center',
            }}>
              Long-press the image above → Save to Photos
            </div>
          ) : (
            <button
              onClick={download}
              style={{
                padding: '10px 24px', borderRadius: 8, border: 'none',
                background: '#16a34a', color: '#fff',
                fontSize: 13, fontWeight: 700, cursor: 'pointer',
                fontFamily: 'system-ui',
              }}
            >
              Download PNG
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              padding: '10px 16px', borderRadius: 8,
              border: '1px solid rgba(255,255,255,.2)',
              background: 'transparent', color: 'rgba(255,255,255,.7)',
              fontSize: 13, fontWeight: 600, cursor: 'pointer',
              fontFamily: 'system-ui',
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
