import { Player } from '../types';

interface ExportOptions {
  teamName: string;
  formation: string;
  kitPrimary: string;
  kitSecondary: string;
  players: Player[];
  opponent?: string;
  date?: string;
}

const STRIPE_COUNT = 11;

function hexToRgb(hex: string) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function lighten(hex: string, amt: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.min(255, r + amt)},${Math.min(255, g + amt)},${Math.min(255, b + amt)})`;
}

function contrastColor(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return lum > 140 ? '#111' : '#fff';
}

// Polyfill for older Safari
if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x: number, y: number, w: number, h: number, r: number) {
    this.beginPath();
    this.moveTo(x + r, y);
    this.lineTo(x + w - r, y);
    this.quadraticCurveTo(x + w, y, x + w, y + r);
    this.lineTo(x + w, y + h - r);
    this.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    this.lineTo(x + r, y + h);
    this.quadraticCurveTo(x, y + h, x, y + h - r);
    this.lineTo(x, y + r);
    this.quadraticCurveTo(x, y, x + r, y);
    this.closePath();
    return this;
  };
}

export async function exportLineupPng(opts: ExportOptions) {
  const W = 700;
  const H = 920;
  const canvas = document.createElement('canvas');
  canvas.width = W * 2;   // 2x for retina
  canvas.height = H * 2;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(2, 2);

  // ── Background ──
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#0f2318');
  bg.addColorStop(1, '#0a1a10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // ── Pitch area ──
  const PX = 50, PY = 100;
  const PW = W - 100, PH = H - 220;

  // Pitch stripes
  const stripeH = PH / STRIPE_COUNT;
  for (let i = 0; i < STRIPE_COUNT; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#2d7a3a' : '#2a6e35';
    ctx.fillRect(PX, PY + i * stripeH, PW, stripeH);
  }

  // Pitch border & lines
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(PX + 2, PY + 2, PW - 4, PH - 4);

  // Halfway line
  ctx.beginPath();
  ctx.moveTo(PX + 2, PY + PH / 2);
  ctx.lineTo(PX + PW - 2, PY + PH / 2);
  ctx.stroke();

  // Centre circle
  ctx.beginPath();
  ctx.arc(PX + PW / 2, PY + PH / 2, PW * 0.13, 0, Math.PI * 2);
  ctx.stroke();

  // Centre spot
  ctx.beginPath();
  ctx.arc(PX + PW / 2, PY + PH / 2, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fill();

  // Penalty boxes (top & bottom)
  const bw = PW * 0.59, bh = PH * 0.157;
  const bx = PX + (PW - bw) / 2;
  ctx.strokeRect(bx, PY + 2, bw, bh);           // top
  ctx.strokeRect(bx, PY + PH - bh - 2, bw, bh); // bottom

  // 6-yard boxes
  const sw = PW * 0.27, sh = PH * 0.052;
  const sx = PX + (PW - sw) / 2;
  ctx.strokeRect(sx, PY + 2, sw, sh);
  ctx.strokeRect(sx, PY + PH - sh - 2, sw, sh);

  // ── Player tokens ──
  const onPitch = opts.players.filter(p => !p.onBench);
  const R = 15;

  for (const p of onPitch) {
    const cx = PX + (p.x / 100) * PW;
    const cy = PY + (p.y / 100) * PH;
    const isGK = p.id === 0;
    const fill = isGK ? '#f59e0b' : opts.kitPrimary;
    const text = contrastColor(fill);

    // Shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 2;

    // Jersey circle
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = opts.kitSecondary;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Number
    ctx.fillStyle = text;
    ctx.font = `bold ${p.number >= 10 ? 9 : 11}px "Arial", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(p.number || p.id + 1), cx, cy);

    // Captain marker
    if (p.isCaptain) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 7px Arial';
      ctx.fillText('©', cx + R * 0.65, cy - R * 0.65);
    }

    // Name below
    const name = p.name || `P${p.id + 1}`;
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `bold 9px "Arial", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const label = name.length > 10 ? name.slice(0, 9) + '…' : name;
    // small pill bg
    const tw = ctx.measureText(label).width + 8;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.roundRect(cx - tw / 2, cy + R + 2, tw, 13, 3);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText(label, cx, cy + R + 3);
  }

  // ── Header ──
  // Team name
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px "Arial Black", Arial, sans-serif';
  const displayName = opts.teamName || 'MY SQUAD';
  ctx.fillText(displayName.toUpperCase(), PX, 55);

  // Formation badge
  const fBadgeX = PX + ctx.measureText(displayName.toUpperCase()).width + 14;
  ctx.fillStyle = 'rgba(22,163,74,0.25)';
  ctx.beginPath();
  ctx.roundRect(fBadgeX, 40, 70, 28, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(22,163,74,0.6)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#4ade80';
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(opts.formation, fBadgeX + 35, 54);

  // Opponent / date line
  if (opts.opponent || opts.date) {
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = '11px Arial';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const info = [opts.opponent && `vs ${opts.opponent}`, opts.date].filter(Boolean).join('  ·  ');
    ctx.fillText(info, PX, 82);
  }

  // ── Watermark ──
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.font = 'bold 11px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'bottom';
  ctx.fillText('⚡ Made with SquadKit · squad-kit.vercel.app', W / 2, H - 14);

  // ── Download ──
  const url = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = url;
  a.download = `${(opts.teamName || 'squadkit').toLowerCase().replace(/\s+/g, '-')}-lineup.png`;
  a.click();
}
