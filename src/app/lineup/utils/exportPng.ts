interface ExportOptions {
  teamName: string;
  formation: string;
}

function isMobile(): boolean {
  return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
}

export async function exportLineupPng(opts: ExportOptions) {
  const { toPng } = await import('html-to-image');

  // Find the pitch element
  const pitchEl = document.querySelector('[data-export="pitch"]') as HTMLElement | null;
  if (!pitchEl) return;

  // Temporarily hide the subs bench strip and formation watermark text
  // so the export is clean — we'll add our own header overlay
  const hiddenEls: HTMLElement[] = [];

  try {
    const png = await toPng(pitchEl, {
      cacheBust: true,
      pixelRatio: 2,
      // Skip cross-origin Fontshare — canvas will fall back to system-ui
      skipFonts: true,
      filter: (node) => {
        // Keep everything — let html-to-image handle it
        return true;
      },
      style: {
        // Ensure the captured element fills the export canvas
        borderRadius: '0',
      },
    });

    // Draw a final composite: header strip + the captured pitch
    const img = new Image();
    await new Promise<void>((res, rej) => {
      img.onload = () => res();
      img.onerror = rej;
      img.src = png;
    });

    const HEADER = 60;
    const FOOTER = 36;
    const W = img.naturalWidth;
    const H = img.naturalHeight;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H + HEADER + FOOTER;
    const ctx = canvas.getContext('2d')!;

    // Header bg
    ctx.fillStyle = '#0f2318';
    ctx.fillRect(0, 0, W, HEADER);

    // Team name
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(W * 0.034)}px "Arial Black", Arial, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(opts.teamName.toUpperCase() || 'MY SQUAD', Math.round(W * 0.03), HEADER / 2);

    // Formation badge
    const badgeX = Math.round(W * 0.03) + ctx.measureText(opts.teamName.toUpperCase() || 'MY SQUAD').width + Math.round(W * 0.02);
    const bw = Math.round(W * 0.1), bh = Math.round(HEADER * 0.5);
    const by = (HEADER - bh) / 2;
    ctx.fillStyle = 'rgba(22,163,74,0.25)';
    ctx.strokeStyle = 'rgba(22,163,74,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(badgeX, by, bw, bh, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.font = `bold ${Math.round(W * 0.022)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(opts.formation, badgeX + bw / 2, HEADER / 2);

    // Pitch image
    ctx.drawImage(img, 0, HEADER, W, H);

    // Footer
    ctx.fillStyle = '#0f2318';
    ctx.fillRect(0, H + HEADER, W, FOOTER);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = `bold ${Math.round(W * 0.018)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡ Made with SquadKit · squad-kit.vercel.app', W / 2, H + HEADER + FOOTER / 2);

    const finalUrl = canvas.toDataURL('image/png');
    const filename = `${(opts.teamName || 'squadkit').toLowerCase().replace(/\s+/g, '-')}-lineup.png`;

    if (isMobile()) {
      // Mobile: open in new tab — user can long-press → Save Image
      const win = window.open('', '_blank');
      if (win) {
        win.document.write(`
          <!doctype html>
          <html>
          <head>
            <meta name="viewport" content="width=device-width,initial-scale=1">
            <title>${filename}</title>
            <style>
              body { margin: 0; background: #111; display: flex; flex-direction: column; align-items: center; min-height: 100dvh; }
              img { max-width: 100%; display: block; }
              p { color: #aaa; font-family: system-ui; font-size: 13px; margin: 12px; text-align: center; }
            </style>
          </head>
          <body>
            <img src="${finalUrl}" alt="lineup" />
            <p>Long-press the image → Save to Photos</p>
          </body>
          </html>
        `);
        win.document.close();
      }
    } else {
      // Desktop: trigger download
      const a = document.createElement('a');
      a.href = finalUrl;
      a.download = filename;
      a.click();
    }
  } catch (err) {
    console.error('Export failed:', err);
    alert('Export failed — try again or use a screenshot.');
  }
}
