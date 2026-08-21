import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DB_PATH = path.join('/tmp', 'squadkit-codes.json');

async function readDb(): Promise<Record<string, unknown>> {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function writeDb(db: Record<string, unknown>) {
  await fs.writeFile(DB_PATH, JSON.stringify(db), 'utf8');
}

function randomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// POST /api/squad — save lineup, return code
export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body || typeof body !== 'object') {
    return NextResponse.json({ error: 'Invalid body' }, { status: 400 });
  }

  const db = await readDb();
  let code = randomCode();
  // Avoid collisions
  while (db[code]) code = randomCode();

  db[code] = { ...body, savedAt: Date.now() };
  await writeDb(db);

  return NextResponse.json({ code });
}

// GET /api/squad?code=XXXXX — retrieve lineup
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code')?.toUpperCase();
  if (!code) return NextResponse.json({ error: 'Missing code' }, { status: 400 });

  const db = await readDb();
  const squad = db[code];
  if (!squad) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json(squad);
}
