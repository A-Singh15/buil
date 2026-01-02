import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const LOCAL_DB_PATH = path.join(process.cwd(), 'local-db.json');

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const file = searchParams.get('file');

  if (!file) {
    return NextResponse.json({ error: 'File parameter required' }, { status: 400 });
  }

  try {
    if (process.env.POSTGRES_URL) {
      const { rows } = await sql`SELECT html FROM pages WHERE name = ${file} LIMIT 1;`;
      if (rows.length > 0) {
        return new NextResponse(rows[0].html, { headers: { 'Content-Type': 'text/html' } });
      }
    } else {
      if (fs.existsSync(LOCAL_DB_PATH)) {
        const db = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
        if (db[file]) {
           return new NextResponse(db[file], { headers: { 'Content-Type': 'text/html' } });
        }
      }
    }

    // If not found, return 404 or maybe the template?
    // VvvebJs usually expects the HTML content.
    return NextResponse.json({ error: 'Page not found' }, { status: 404 });

  } catch (error) {
    console.error('Load error:', error);
    return NextResponse.json({ error: 'Failed to load' }, { status: 500 });
  }
}
