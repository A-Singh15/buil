import { sql } from '@vercel/postgres';
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Define the path for the local fallback DB (JSON file for simplicity in sandbox)
const LOCAL_DB_PATH = path.join(process.cwd(), 'local-db.json');

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as string;
    const startTemplateUrl = formData.get('startTemplateUrl') as string;
    const html = formData.get('html') as string;

    // In VvvebJs save.php, it handles multiple actions.
    // Here we primarily handle saving the content.
    // The editor sends 'html', 'file', 'startTemplateUrl' etc.

    const pageName = file || 'index.html';

    // Check if we are in a Vercel environment with Postgres
    if (process.env.POSTGRES_URL) {
      // Ensure table exists
      await sql`CREATE TABLE IF NOT EXISTS pages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) UNIQUE NOT NULL,
        html TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );`;

      // Upsert
      await sql`
        INSERT INTO pages (name, html, updated_at)
        VALUES (${pageName}, ${html}, CURRENT_TIMESTAMP)
        ON CONFLICT (name)
        DO UPDATE SET html = ${html}, updated_at = CURRENT_TIMESTAMP;
      `;

      return NextResponse.json({ success: true, message: 'Saved to Postgres' });
    } else {
      // Local Fallback (File System / Mock)
      // Since the sandbox allows FS writes, we can write to a JSON file to simulate DB

      let db: Record<string, string> = {};
      if (fs.existsSync(LOCAL_DB_PATH)) {
        db = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
      }

      db[pageName] = html;
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(db, null, 2));

      console.log(`Saved ${pageName} locally.`);
      return NextResponse.json({ success: true, message: 'Saved locally' });
    }

  } catch (error) {
    console.error('Save error:', error);
    return NextResponse.json({ success: false, error: 'Failed to save' }, { status: 500 });
  }
}
