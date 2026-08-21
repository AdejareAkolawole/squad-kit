'use client';

import { useRef, useState, useCallback } from 'react';
import {
  TacticArrow, TacticZone, TacticText,
  TacticStyle, TacticTool, TacticZoneStyle, Player,
} from '../types';

// ── Style configs ─────────────────────────────────────────────────────────────

export const ARROW_STYLES: Record<TacticStyle, {
  label: string; emoji: string; color: string; dash?: string; width: number;
  head: 'filled' | 'open' | 'diamond';
}> = {
  run:     { label: 'Run',     emoji: '🏃', color: '#fbbf24', width: 2.2, head: 'filled' },
  pass:    { label: 'Pass',    emoji: '⚽', color: '#ffffff', width: 1.8, head: 'open'   },
  press:   { label: 'Press',   emoji: '🔴', color: '#ef4444', dash: '4,3', width: 2, head: 'filled' },
  dribble: { label: 'Dribble', emoji: '💫', color: '#f97316', dash: '2,2', width: 2, head: 'diamond'},
};

export const ZONE_STYLES: Record<TacticZoneStyle, { label: string; color: string; fill: string }> = {
  press:   { label: 'Press',   color: 'rgba(239,68,68,.8)',   fill: 'rgba(239,68,68,.18)'   },
  defend:  { label: 'Defend',  color: 'rgba(59,130,246,.8)',  fill: 'rgba(59,130,246,.18)'  },
  attack:  { label: 'Attack',  color: 'rgba(34,197,94,.8)',   fill: 'rgba(34,197,94,.18)'   },
  neutral: { label: 'Neutral', color: 'rgba(255,255,255,.6)', fill: 'rgba(255,255,255,.1)'  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function curvePath(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  const off = len * 0.22;
  return `M ${x1} ${y1} Q ${mx + (-dy / len) * off} ${my + (dx / len) * off} ${x2} ${y2}`;
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function snapToPlayer(x: number, y: number, players: Player[], threshold = 8): Player | null {
  for (const p of players) {
    if (p.onBench) continue;
    const dx = p.x - x, dy = p.y - y;
    if (Math.sqrt(dx * dx + dy * dy) < threshold) return p;
  }
  return null;
}

// ── SVG Markers ───────────────────────────────────────────────────────────────

function Markers() {
  return (
    <defs>
      {(Object.entries(ARROW_STYLES) as [TacticStyle, typeof ARROW_STYLES[TacticStyle]][]).map(([key, s]) => (
        <marker key={key} id={`tm-${key}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5"
          orient="auto" markerUnits="strokeWidth">
          {s.head === 'filled'  && <path d="M0,0 L0,7 L7,3.5 z" fill={s.color} />}
          {s.head === 'open'    && <path d="M0,1 L6,3.5 L0,6" fill="none" stroke={s.color} strokeWidth="1.2" />}
          {s.head === 'diamond' && <path d="M0,3.5 L3.5,0 L7,3.5 L3.5,7 z" fill={s.color} />}
        </marker>
      ))}
    </defs>
  );
}

// ── Arrow rendering ───────────────────────────────────────────────────────────

function ArrowPath({ a, selected, onClick }: {
  a: TacticArrow; selected: boolean; onClick: () => void;
}) {
  const s = ARROW_STYLES[a.style];
  const d = curvePath(a.x1, a.y1, a.x2, a.y2);
  const mx = (a.x1 + a.x2) / 2 + (-(a.y2 - a.y1) / (Math.sqrt((a.x2-a.x1)**2+(a.y2-a.y1)**2)||1)) * ((Math.sqrt((a.x2-a.x1)**2+(a.y2-a.y1)**2)||1) * 0.11);
  const my = (a.y1 + a.y2) / 2 + ((a.x2 - a.x1) / (Math.sqrt((a.x2-a.x1)**2+(a.y2-a.y1)**2)||1)) * ((Math.sqrt((a.x2-a.x1)**2+(a.y2-a.y1)**2)||1) * 0.11);

  return (
    <g>
      {/* Hit area */}
      <path d={d} fill="none" stroke="transparent" strokeWidth="7"
        style={{ cursor: 'pointer' }} onClick={e => { e.stopPropagation(); onClick(); }} />
      {/* Visual */}
      <path d={d} fill="none" stroke={selected ? '#fff' : s.color}
        strokeWidth={s.width} strokeLinecap="round"
        strokeDasharray={s.dash}
        markerEnd={`url(#tm-${a.style})`}
        style={{ filter: selected ? 'drop-shadow(0 0 4px rgba(255,255,255,.9))' : undefined, pointerEvents: 'none' }}
        opacity={selected ? 1 : 0.9}
      />
      {/* Sequence badge */}
      {a.seq != null && (
        <g style={{ pointerEvents: 'none' }}>
          <circle cx={mx} cy={my} r="3.5" fill="#0f172a" stroke={s.color} strokeWidth="0.8" />
          <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle"
            fill="#fff" fontSize="3.2" fontWeight="bold" fontFamily="Arial">
            {a.seq}
          </text>
        </g>
      )}
    </g>
  );
}

// ── Zone rendering ────────────────────────────────────────────────────────────

function ZonePath({ z, selected, onClick }: {
  z: TacticZone; selected: boolean; onClick: () => void;
}) {
  const zs = ZONE_STYLES[z.zoneStyle];
  const strokeColor = selected ? '#fff' : zs.color;
  const shared = {
    fill: zs.fill, stroke: strokeColor, strokeWidth: 1.2,
    strokeDasharray: '3,2', opacity: selected ? 1 : 0.88,
    style: { cursor: 'pointer', filter: selected ? 'drop-shadow(0 0 4px rgba(255,255,255,.7))' : undefined },
    onClick: (e: React.MouseEvent) => { e.stopPropagation(); onClick(); },
  };

  if (z.shape === 'circle') {
    const r = z.w / 2;
    return <ellipse cx={z.x} cy={z.y} rx={r} ry={z.h / 2} {...shared} />;
  }
  return <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="1" {...shared} />;
}

// ── Text rendering ────────────────────────────────────────────────────────────

function TextLabel({ t, selected, onClick }: {
  t: TacticText; selected: boolean; onClick: () => void;
}) {
  return (
    <g style={{ cursor: 'pointer' }} onClick={e => { e.stopPropagation(); onClick(); }}>
      <text x={t.x} y={t.y} textAnchor="middle" dominantBaseline="middle"
        fill={selected ? '#fff' : '#fff'} fontSize="4.5" fontWeight="800"
        fontFamily="Arial, sans-serif"
        style={{
          filter: selected
            ? 'drop-shadow(0 0 4px rgba(255,255,255,.9))'
            : 'drop-shadow(0 1px 3px rgba(0,0,0,.9))',
          userSelect: 'none',
        }}>
        {t.text}
      </text>
    </g>
  );
}

// ── Delete button ─────────────────────────────────────────────────────────────

function DeleteBtn({ x, y, onDelete }: { x: number; y: number; onDelete: () => void }) {
  return (
    <g style={{ cursor: 'pointer' }} onClick={e => { e.stopPropagation(); onDelete(); }}>
      <circle cx={x} cy={y} r="4.5" fill="#ef4444" stroke="#fff" strokeWidth="0.8" />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="middle"
        fill="#fff" fontSize="4.5" fontWeight="bold">✕</text>
    </g>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

interface Props {
  arrows: TacticArrow[];
  zones: TacticZone[];
  texts: TacticText[];
  activeTool: TacticTool;
  activeZoneStyle: TacticZoneStyle;
  seqMode: boolean;
  nextSeq: number;
  players: Player[];
  onAddArrow: (a: TacticArrow) => void;
  onAddZone: (z: TacticZone) => void;
  onAddText: (t: TacticText) => void;
  onRemoveArrow: (id: string) => void;
  onRemoveZone: (id: string) => void;
  onRemoveText: (id: string) => void;
}

type Selected = { kind: 'arrow' | 'zone' | 'text'; id: string } | null;
type DrawState =
  | { mode: 'arrow'; drawing: boolean; x1: number; y1: number; snapStartId?: number }
  | { mode: 'zone';  drawing: boolean; x1: number; y1: number }
  | null;

export default function TacticsOverlay({
  arrows, zones, texts,
  activeTool, activeZoneStyle, seqMode, nextSeq, players,
  onAddArrow, onAddZone, onAddText,
  onRemoveArrow, onRemoveZone, onRemoveText,
}: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const drawRef = useRef<DrawState>(null);
  const [preview, setPreview] = useState<{ x2: number; y2: number } | null>(null);
  const [selected, setSelected] = useState<Selected>(null);
  const [textPlacement, setTextPlacement] = useState<{ x: number; y: number } | null>(null);
  const [textDraft, setTextDraft] = useState('');

  function svgPt(e: PointerEvent | React.PointerEvent): { x: number; y: number } {
    const r = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left)  / r.width)  * 100,
      y: ((e.clientY - r.top)   / r.height) * 100,
    };
  }

  const isArrowTool = (t: TacticTool): t is TacticStyle =>
    ['run','pass','press','dribble'].includes(t);
  const isZoneTool = (t: TacticTool) =>
    t === 'zone-circle' || t === 'zone-rect';

  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    e.preventDefault();
    const target = e.target as SVGElement;
    if (target.dataset.interactive) return; // clicked on existing element

    setSelected(null);
    if (textPlacement) { setTextPlacement(null); return; }

    if (activeTool === 'text') {
      const { x, y } = svgPt(e);
      setTextPlacement({ x, y });
      setTextDraft('');
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = svgPt(e);

    if (isArrowTool(activeTool)) {
      const snapped = snapToPlayer(x, y, players);
      drawRef.current = {
        mode: 'arrow', drawing: false,
        x1: snapped ? snapped.x : x,
        y1: snapped ? snapped.y : y,
        snapStartId: snapped?.id,
      };
    } else if (isZoneTool(activeTool)) {
      drawRef.current = { mode: 'zone', drawing: false, x1: x, y1: y };
    }
  }

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!drawRef.current) return;
    e.preventDefault();
    const { x, y } = svgPt(e);
    const dr = drawRef.current;
    const dx = x - dr.x1, dy = y - dr.y1;
    if (!dr.drawing && Math.sqrt(dx * dx + dy * dy) > 3) dr.drawing = true;
    if (dr.drawing) setPreview({ x2: x, y2: y });
  }

  function onPointerUp(e: React.PointerEvent<SVGSVGElement>) {
    e.preventDefault();
    if (!drawRef.current) return;
    const { x, y } = svgPt(e);
    const dr = drawRef.current;

    if (dr.drawing) {
      const dx = x - dr.x1, dy = y - dr.y1;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dr.mode === 'arrow' && dist > 5) {
        const snappedEnd = snapToPlayer(x, y, players);
        onAddArrow({
          id: uid(),
          x1: dr.x1, y1: dr.y1,
          x2: snappedEnd ? snappedEnd.x : x,
          y2: snappedEnd ? snappedEnd.y : y,
          style: activeTool as TacticStyle,
          seq: seqMode ? nextSeq : undefined,
          snapStartId: (dr as { snapStartId?: number }).snapStartId,
          snapEndId: snappedEnd?.id,
        });
      }

      if (dr.mode === 'zone' && dist > 4) {
        const shape = activeTool === 'zone-circle' ? 'circle' : 'rect';
        if (shape === 'circle') {
          const cx = (dr.x1 + x) / 2, cy = (dr.y1 + y) / 2;
          onAddZone({ id: uid(), shape, x: cx, y: cy, w: Math.abs(dx), h: Math.abs(dy), zoneStyle: activeZoneStyle });
        } else {
          onAddZone({
            id: uid(), shape,
            x: Math.min(dr.x1, x), y: Math.min(dr.y1, y),
            w: Math.abs(dx), h: Math.abs(dy),
            zoneStyle: activeZoneStyle,
          });
        }
      }
    }

    drawRef.current = null;
    setPreview(null);
  }

  function confirmText() {
    if (textPlacement && textDraft.trim()) {
      onAddText({ id: uid(), x: textPlacement.x, y: textPlacement.y, text: textDraft.trim() });
    }
    setTextPlacement(null);
    setTextDraft('');
  }

  const dr = drawRef.current;
  const previewPath = dr && preview
    ? dr.mode === 'arrow'
      ? curvePath(dr.x1, dr.y1, preview.x2, preview.y2)
      : null
    : null;

  // Snap indicator circles
  const snapPlayers = players.filter(p => !p.onBench);

  return (
    <>
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          zIndex: 15,
          cursor: activeTool === 'text' ? 'text' : 'crosshair',
          touchAction: 'none',
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        <Markers />

        {/* Snap indicators — subtle ring on each player when in arrow mode */}
        {isArrowTool(activeTool) && snapPlayers.map(p => (
          <circle key={p.id} cx={p.x} cy={p.y} r="7"
            fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="0.8"
            strokeDasharray="2,2" style={{ pointerEvents: 'none' }} />
        ))}

        {/* Zones */}
        {zones.map(z => (
          <ZonePath key={z.id} z={z}
            selected={selected?.kind === 'zone' && selected.id === z.id}
            onClick={() => setSelected({ kind: 'zone', id: z.id })} />
        ))}

        {/* Arrows */}
        {arrows.map(a => (
          <ArrowPath key={a.id} a={a}
            selected={selected?.kind === 'arrow' && selected.id === a.id}
            onClick={() => setSelected({ kind: 'arrow', id: a.id })} />
        ))}

        {/* Text labels */}
        {texts.map(t => (
          <TextLabel key={t.id} t={t}
            selected={selected?.kind === 'text' && selected.id === t.id}
            onClick={() => setSelected({ kind: 'text', id: t.id })} />
        ))}

        {/* Delete button for selected item */}
        {selected && (() => {
          if (selected.kind === 'arrow') {
            const a = arrows.find(x => x.id === selected.id);
            if (!a) return null;
            const mx = (a.x1 + a.x2) / 2, my = (a.y1 + a.y2) / 2;
            return <DeleteBtn x={mx} y={my} onDelete={() => { onRemoveArrow(selected.id); setSelected(null); }} />;
          }
          if (selected.kind === 'zone') {
            const z = zones.find(x => x.id === selected.id);
            if (!z) return null;
            const cx = z.shape === 'circle' ? z.x : z.x + z.w / 2;
            const cy = z.shape === 'circle' ? z.y : z.y + z.h / 2;
            return <DeleteBtn x={cx} y={cy} onDelete={() => { onRemoveZone(selected.id); setSelected(null); }} />;
          }
          if (selected.kind === 'text') {
            const t = texts.find(x => x.id === selected.id);
            if (!t) return null;
            return <DeleteBtn x={t.x + 6} y={t.y - 5} onDelete={() => { onRemoveText(selected.id); setSelected(null); }} />;
          }
          return null;
        })()}

        {/* Arrow preview */}
        {previewPath && (() => {
          const s = ARROW_STYLES[activeTool as TacticStyle];
          return (
            <path d={previewPath} fill="none" stroke={s.color}
              strokeWidth={s.width} strokeLinecap="round"
              strokeDasharray={s.dash}
              markerEnd={`url(#tm-${activeTool})`}
              opacity={0.55} style={{ pointerEvents: 'none' }} />
          );
        })()}

        {/* Zone preview */}
        {dr?.mode === 'zone' && preview && (() => {
          const zs = ZONE_STYLES[activeZoneStyle];
          const dx = preview.x2 - dr.x1, dy = preview.y2 - dr.y1;
          if (activeTool === 'zone-circle') {
            const cx = (dr.x1 + preview.x2) / 2, cy = (dr.y1 + preview.y2) / 2;
            return <ellipse cx={cx} cy={cy} rx={Math.abs(dx)/2} ry={Math.abs(dy)/2}
              fill={zs.fill} stroke={zs.color} strokeWidth="1.2" strokeDasharray="3,2"
              opacity={0.7} style={{ pointerEvents: 'none' }} />;
          }
          return <rect x={Math.min(dr.x1, preview.x2)} y={Math.min(dr.y1, preview.y2)}
            width={Math.abs(dx)} height={Math.abs(dy)} rx="1"
            fill={zs.fill} stroke={zs.color} strokeWidth="1.2" strokeDasharray="3,2"
            opacity={0.7} style={{ pointerEvents: 'none' }} />;
        })()}

        {/* Text placement crosshair */}
        {activeTool === 'text' && !textPlacement && (
          <text x="50" y="50" textAnchor="middle" dominantBaseline="middle"
            fill="rgba(255,255,255,.3)" fontSize="5" fontFamily="Arial"
            style={{ pointerEvents: 'none', userSelect: 'none' }}>
            Tap to place text
          </text>
        )}
      </svg>

      {/* Floating text input (absolutely positioned over the pitch) */}
      {textPlacement && (
        <div style={{
          position: 'absolute',
          left: `${textPlacement.x}%`,
          top: `${textPlacement.y}%`,
          transform: 'translate(-50%, -50%)',
          zIndex: 100,
        }}>
          <input
            autoFocus
            value={textDraft}
            onChange={e => setTextDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') confirmText(); if (e.key === 'Escape') { setTextPlacement(null); } }}
            onBlur={confirmText}
            placeholder="Type label…"
            style={{
              background: 'rgba(0,0,0,.8)',
              border: '1.5px solid rgba(255,255,255,.5)',
              borderRadius: 6, color: '#fff',
              fontSize: 13, fontWeight: 700,
              padding: '4px 10px', outline: 'none',
              fontFamily: 'inherit', textAlign: 'center',
              minWidth: 100,
            }}
          />
        </div>
      )}
    </>
  );
}
