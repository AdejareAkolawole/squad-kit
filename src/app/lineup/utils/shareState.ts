import LZString from 'lz-string';
import { Player } from '../types';

export interface SharePayload {
  teamName: string;
  formation: string;
  size: number;
  kitPrimary: string;
  kitSecondary: string;
  players: Player[];
  subs: Player[];
}

export function encodeState(payload: SharePayload): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(payload));
}

export function decodeState(raw: string): SharePayload | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(raw);
    if (!json) return null;
    return JSON.parse(json) as SharePayload;
  } catch {
    return null;
  }
}

export function buildShareUrl(payload: SharePayload): string {
  const encoded = encodeState(payload);
  const base = typeof window !== 'undefined' ? window.location.origin : '';
  return `${base}/lineup?s=${encoded}`;
}
