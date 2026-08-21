import { Player } from './types';

export const FORMATIONS: Record<number, Record<string, Array<{ count: number; y: number }>>> = {
  4: {
    '1-2':    [{ count: 1, y: 88 }, { count: 1, y: 55 }, { count: 2, y: 16 }],
    '2-1':    [{ count: 1, y: 88 }, { count: 2, y: 55 }, { count: 1, y: 16 }],
    '1-1-1':  [{ count: 1, y: 88 }, { count: 1, y: 62 }, { count: 1, y: 38 }, { count: 1, y: 16 }],
  },
  5: {
    '2-1-1':  [{ count: 1, y: 88 }, { count: 2, y: 64 }, { count: 1, y: 40 }, { count: 1, y: 16 }],
    '1-2-1':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '1-1-2':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 1, y: 44 }, { count: 2, y: 16 }],
  },
  6: {
    '2-2-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '3-1-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 1, y: 42 }, { count: 1, y: 16 }],
    '2-1-2':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 1, y: 42 }, { count: 2, y: 16 }],
    '1-3-1':  [{ count: 1, y: 88 }, { count: 1, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
  },
  7: {
    '3-2-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '2-3-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '2-2-2':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 2, y: 42 }, { count: 2, y: 16 }],
    '3-1-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 1, y: 44 }, { count: 2, y: 16 }],
  },
  8: {
    '3-3-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '3-2-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 2, y: 44 }, { count: 2, y: 16 }],
    '4-2-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 2, y: 42 }, { count: 1, y: 16 }],
    '2-4-1':  [{ count: 1, y: 88 }, { count: 2, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
  },
  9: {
    '3-4-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
    '4-3-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 3, y: 42 }, { count: 1, y: 16 }],
    '3-3-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 3, y: 42 }, { count: 2, y: 16 }],
    '4-2-2':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 2, y: 44 }, { count: 2, y: 16 }],
  },
  10: {
    '4-4-1':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 4, y: 42 }, { count: 1, y: 16 }],
    '4-3-2':  [{ count: 1, y: 88 }, { count: 4, y: 66 }, { count: 3, y: 44 }, { count: 2, y: 16 }],
    '3-5-1':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 5, y: 42 }, { count: 1, y: 16 }],
    '3-4-2':  [{ count: 1, y: 88 }, { count: 3, y: 66 }, { count: 4, y: 44 }, { count: 2, y: 16 }],
  },
  11: {
    '4-4-2':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 4, y: 44 }, { count: 2, y: 16 }],
    '4-3-3':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 3, y: 44 }, { count: 3, y: 16 }],
    '4-2-3-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 2, y: 52 }, { count: 3, y: 32 }, { count: 1, y: 14 }],
    '4-1-4-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 1, y: 55 }, { count: 4, y: 37 }, { count: 1, y: 14 }],
    '4-4-1-1':  [{ count: 1, y: 88 }, { count: 4, y: 70 }, { count: 4, y: 48 }, { count: 1, y: 30 }, { count: 1, y: 13 }],
    '4-5-1':    [{ count: 1, y: 88 }, { count: 4, y: 68 }, { count: 5, y: 42 }, { count: 1, y: 16 }],
    '3-5-2':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 5, y: 44 }, { count: 2, y: 16 }],
    '3-4-3':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 4, y: 44 }, { count: 3, y: 16 }],
    '5-3-2':    [{ count: 1, y: 88 }, { count: 5, y: 68 }, { count: 3, y: 44 }, { count: 2, y: 16 }],
    '5-4-1':    [{ count: 1, y: 88 }, { count: 5, y: 68 }, { count: 4, y: 44 }, { count: 1, y: 16 }],
    '3-6-1':    [{ count: 1, y: 88 }, { count: 3, y: 68 }, { count: 6, y: 42 }, { count: 1, y: 16 }],
  },
};

export const ROLE_GROUPS = [
  { group: 'Goalkeeper', options: ['GK – Goalkeeper', 'SK – Sweeper Keeper'] },
  { group: 'Defender', options: ['CB – Centre Back', 'LCB – Left Centre Back', 'RCB – Right Centre Back', 'LB – Left Back', 'RB – Right Back', 'LWB – Left Wing Back', 'RWB – Right Wing Back', 'BPD – Ball-Playing Defender', 'SW – Sweeper'] },
  { group: 'Defensive Mid', options: ['CDM – Defensive Mid', 'HM – Half Back', 'DM – Deep-Lying Mid'] },
  { group: 'Central Mid', options: ['CM – Central Mid', 'BCM – Box-to-Box Mid'] },
  { group: 'Attacking Mid', options: ['CAM – Attacking Mid', 'TQ – Trequartista', 'SS – Shadow Striker'] },
  { group: 'Wide', options: ['LM – Left Mid', 'RM – Right Mid', 'LW – Left Winger', 'RW – Right Winger', 'IF – Inside Forward', 'WG – Winger'] },
  { group: 'Forward', options: ['ST – Striker', 'CF – Centre Forward', 'F9 – False Nine', 'DLF – Deep-Lying Fwd', 'PF – Poacher', 'TM – Target Man'] },
];

export function defaultRole(lineIndex: number, totalLines: number): string {
  if (lineIndex === 0) return 'GK – Goalkeeper';
  if (lineIndex === 1) return 'CB – Centre Back';
  if (lineIndex === totalLines - 1) return 'ST – Striker';
  return 'CM – Central Mid';
}

export function buildPlayers(size: number, formation: string, existing?: Player[]): Player[] {
  const rows = FORMATIONS[size][formation];
  const out: Player[] = [];
  let id = 0;
  rows.forEach((row, lineIndex) => {
    for (let i = 0; i < row.count; i++) {
      const spacing = 80 / (row.count + 1);
      const x = 10 + spacing * (i + 1);
      const prev = existing?.[id];
      out.push(prev
        ? { ...prev, x, y: row.y, id }
        : {
            id, name: '', number: id + 1,
            role: defaultRole(lineIndex, rows.length),
            isCaptain: false, yellowCards: 0, redCard: false, isInjured: false,
            goals: 0, assists: 0, x, y: row.y, onBench: false,
          }
      );
      id++;
    }
  });
  return out;
}
