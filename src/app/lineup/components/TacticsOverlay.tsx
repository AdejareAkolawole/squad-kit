'use client';

import { useRef, useState } from 'react';
import { TacticArrow, TacticStyle } from '../types';

// ── Style config ────────────────────────────────────────────────────────────
export const TACTIC_STYLES: Record<TacticStyle, {
  label: string; emoji: string; color: string;
  dash: string; width: number; markerShape: 'arrow' | 'open' | 'diamond' | 'dot';
}> = {
  run:     { label: 'Run',     emoji: '🏃', color: '#fbbf24', dash: 'none', width: 2.2, markerShape: 'arrow' },
  pass:    { label: 'Pass',    emoji: '⚽', color: '#ffffff', dash: 'none', width: 1.8, markerShape: 'open'  },
  press:   { label: 'Press',   emoji: '🔴', color: '#ef4444', dash: '4,3',  width: 2,   markerShape: 'arrow' },
  dribble: { label: 'Dribble', emoji: '💫', color: '#f97316', dash: '2,2',  width: 2,   markerShape: 'diamond'},
};

// ── Curve calculation ────────────────────────────────────────────────────────
function curvePath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) || 1;
  // Perpendicular unit vector, offset 20% of length
  const offset = len * 0.22;
  const cx = mx + (-dy / len) * offset;
  const cy = my + ( dx / len) * offset;
  return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
}

// ── SVG markers (one set per colour) ────────────────────────────────────────
function ArrowMarkers() {
  return (
    <defs>
      {(Object.entries(TACTIC_STYLES) as [TacticStyle, typeof TACTIC_STYLES[TacticStyle]][]).map(([key, s]) => (
        <marker
          key={key}
          id={`tm-${key}`}
          markerWidth="6" markerHeight="6"
          refX="5" refY="3"
          orient="auto"
          markerUnits="strokeWidth"
        >
          {s.markerShape === 'arrow' && (
            <path d="M0,0 L0,6 L6,3 z" fill={s.color} />
          )}
          {s.markerShape === 'open' && (
            <path d="M0,1 L5,3 L0,5" fill="none" stroke={s.color} strokeWidth="1.2" />
          )}
          {s.markerShape === 'diamond' && (
            <path d="M0,3 L3,0 L6,3 L3,6 z" fill={s.color} />
          )}
          {s.markerShape === 'dot' && (
            <circle cx="3" cy="3" r="2.5" fill={s.color} />
          )}
        </marker>
      ))}
      {/* Wider invisible hit-area marker (transparent) */}
    </defs>
  );
}

// ── Props ────────────────────────────────────────────────────────────────────
interface Props {
  arrows: TacticArrow[];
  activeTool: TacticStyle;
  onAdd: (arrow: TacticArrow) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onUndo: () => void;
}

// ── Component ────────────────────────────────────────────────────────────────
export default function TacticsOverlay({ arrows, activeTool, onAdd, onRemove, onClear, onUndo }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const drawRef = useRef<{ drawing: boolean; x1: number; y1: number } | null>(null);
  const [preview, setPreview] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  function svgCoords(e: PointerEvent | React.PointerEvent): { x: number; y: number } {
    const rect = svgRef.current!.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width)  * 100,
      y: ((e.clientY - rect.top)  / rect.height) * 100,
    };
  }

  function onPointerDown(e: React.PointerEvent<SVGSVGElement>) {
    // Only start drawing if we didn't click on an arrow path
    if ((e.target as SVGElement).dataset.arrowId) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = svgCoords(e);
    drawRef.current = { drawing: false, x1: x, y1: y };
    setSelected(null);
  }

  function onPointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!drawRef.current) return;
    const { x, y } = svgCoords(e);
    const dx = x - drawRef.current.x1;
    const dy = y - drawRef.current.y1;
    if (!drawRef.current.drawing && Math.sqrt(dx*dx + dy*dy) > 3) {
      drawRef.current.drawing = true;
    }
    if (drawRef.current.drawing) {
      setPreview({ x1: drawRef.current.x1, y1: drawRef.current.y1, x2: x, y2: y });
    }
  }

  function onPointerUp(e: React.PointerEvent<SVGSVGElement>) {
    if (!drawRef.current) return;
    const { x, y } = svgCoords(e);
    if (drawRef.current.drawing) {
      const dx = x - drawRef.current.x1;
      const dy = y - drawRef.current.y1;
      if (Math.sqrt(dx*dx + dy*dy) > 5) {
        onAdd({
          id: `${Date.now()}-${Math.random().toString(36).slice(2,6)}`,
          x1: drawRef.current.x1, y1: drawRef.current.y1,
          x2: x, y2: y,
          style: activeTool,
        });
      }
    }
    drawRef.current = null;
    setPreview(null);
  }

  const previewStyle = TACTIC_STYLES[activeTool];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        zIndex: 15, cursor: 'crosshair',
        // Prevent touch scroll during draw
        touchAction: 'none',
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <ArrowMarkers />

      {/* Existing arrows */}
      {arrows.map(a => {
        const s = TACTIC_STYLES[a.style];
        const path = curvePath(a.x1, a.y1, a.x2, a.y2);
        const isSelected = selected === a.id;
        return (
          <g key={a.id}>
            {/* Wide invisible hit area */}
            <path
              d={path}
              fill="none"
              stroke="transparent"
              strokeWidth="5"
              data-arrow-id={a.id}
              style={{ cursor: 'pointer' }}
              onClick={e => { e.stopPropagation(); setSelected(prev => prev === a.id ? null : a.id); }}
            />
            {/* Visible arrow */}
            <path
              d={path}
              fill="none"
              stroke={isSelected ? '#fff' : s.color}
              strokeWidth={s.width}
              strokeDasharray={s.dash === 'none' ? undefined : s.dash}
              strokeLinecap="round"
              markerEnd={`url(#tm-${a.style})`}
              opacity={isSelected ? 1 : 0.88}
              style={{ filter: isSelected ? 'drop-shadow(0 0 3px rgba(255,255,255,.8))' : undefined, pointerEvents: 'none' }}
            />
          </g>
        );
      })}

      {/* Preview arrow while drawing */}
      {preview && (
        <path
          d={curvePath(preview.x1, preview.y1, preview.x2, preview.y2)}
          fill="none"
          stroke={previewStyle.color}
          strokeWidth={previewStyle.width}
          strokeDasharray={previewStyle.dash === 'none' ? undefined : previewStyle.dash}
          strokeLinecap="round"
          markerEnd={`url(#tm-${activeTool})`}
          opacity={0.6}
          style={{ pointerEvents: 'none' }}
        />
      )}

      {/* Delete button for selected arrow */}
      {selected && (() => {
        const a = arrows.find(x => x.id === selected);
        if (!a) return null;
        const mx = (a.x1 + a.x2) / 2;
        const my = (a.y1 + a.y2) / 2;
        return (
          <g style={{ cursor: 'pointer' }} onClick={e => { e.stopPropagation(); onRemove(selected); setSelected(null); }}>
            <circle cx={mx} cy={my} r="4" fill="#ef4444" stroke="#fff" strokeWidth="0.8" />
            <text x={mx} y={my} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontSize="4" fontWeight="bold">✕</text>
          </g>
        );
      })()}
    </svg>
  );
}
