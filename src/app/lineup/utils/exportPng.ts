interface ExportOptions {
  teamName: string;
  formation: string;
  onPreview: (dataUrl: string) => void;
  onError: () => void;
}

export async function exportLineupPng(opts: ExportOptions) {
  const { toPng } = await import('html-to-image');

  const pitchEl = document.querySelector('[data-export="pitch"]') as HTMLElement | null;
  if (!pitchEl) { opts.onError(); return; }

  try {
    const png = await toPng(pitchEl, {
      cacheBust: true,
      pixelRatio: 2,
      skipFonts: true,
    });

    // Composite: dark header + captured pitch + footer watermark
    const img = new Image();
    await new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = rej; img.src = png; });

    const HEADER = 60;
    const FOOTER = 36;
    const W = img.naturalWidth;
    const H = img.naturalHeight;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H + HEADER + FOOTER;
    const ctx = canvas.getContext('2d')!;

    // Header
    ctx.fillStyle = '#0f2318';
    ctx.fillRect(0, 0, W, HEADER);
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.round(W * 0.034)}px "Arial Black", Arial, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const name = (opts.teamName || 'MY SQUAD').toUpperCase();
    ctx.fillText(name, Math.round(W * 0.03), HEADER / 2);

    const bx = Math.round(W * 0.03) + ctx.measureText(name).width + Math.round(W * 0.02);
    const bw = Math.round(W * 0.1), bh = Math.round(HEADER * 0.5);
    ctx.fillStyle = 'rgba(22,163,74,0.25)';
    ctx.strokeStyle = 'rgba(22,163,74,0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect?.(bx, (HEADER - bh) / 2, bw, bh, 6) ?? (() => { ctx.rect(bx, (HEADER - bh) / 2, bw, bh); })();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4ade80';
    ctx.font = `bold ${Math.round(W * 0.022)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText(opts.formation, bx + bw / 2, HEADER / 2);

    // Pitch
    ctx.drawImage(img, 0, HEADER, W, H);

    // Footer
    ctx.fillStyle = '#0f2318';
    ctx.fillRect(0, H + HEADER, W, FOOTER);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.font = `bold ${Math.round(W * 0.018)}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡ Made with SquadKit · squad-kit.vercel.app', W / 2, H + HEADER + FOOTER / 2);

    opts.onPreview(canvas.toDataURL('image/png'));
  } catch (err) {
    console.error('Export failed:', err);
    opts.onError();
  }
}
