import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';
import { Note } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (!db) {
    db = await SQLite.openDatabaseAsync('notetaker.db');
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS notes (
        id          TEXT PRIMARY KEY NOT NULL,
        title       TEXT NOT NULL,
        content     TEXT NOT NULL,
        transcript  TEXT NOT NULL,
        duration    INTEGER NOT NULL DEFAULT 0,
        audio_uri   TEXT,
        created_at  TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_notes_created_at ON notes(created_at DESC);
    `);
  }
  return db;
}

function rowToNote(row: Record<string, unknown>): Note {
  return {
    id: row.id as string,
    title: row.title as string,
    content: row.content as string,
    transcript: row.transcript as string,
    duration: row.duration as number,
    audioUri: (row.audio_uri as string) ?? undefined,
    createdAt: row.created_at as string,
  };
}

export async function saveNote(params: {
  title: string;
  content: string;
  transcript: string;
  uri: string | null;
  duration?: number;
}): Promise<Note> {
  const database = await getDb();
  const id = Crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await database.runAsync(
    `INSERT INTO notes (id, title, content, transcript, duration, audio_uri, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    id,
    params.title,
    params.content,
    params.transcript,
    params.duration ?? 0,
    params.uri ?? null,
    createdAt
  );

  return {
    id,
    title: params.title,
    content: params.content,
    transcript: params.transcript,
    duration: params.duration ?? 0,
    audioUri: params.uri ?? undefined,
    createdAt,
  };
}

export async function getAllNotes(searchQuery?: string): Promise<Note[]> {
  const database = await getDb();
  let rows: Record<string, unknown>[];

  if (searchQuery && searchQuery.trim().length > 0) {
    const term = `%${searchQuery.trim()}%`;
    rows = await database.getAllAsync(
      `SELECT * FROM notes WHERE title LIKE ? OR content LIKE ? ORDER BY created_at DESC`,
      term,
      term
    );
  } else {
    rows = await database.getAllAsync(
      `SELECT * FROM notes ORDER BY created_at DESC`
    );
  }

  return rows.map(rowToNote);
}

export async function getNoteById(id: string): Promise<Note | null> {
  const database = await getDb();
  const row = await database.getFirstAsync(
    `SELECT * FROM notes WHERE id = ?`,
    id
  );
  if (!row) return null;
  return rowToNote(row as Record<string, unknown>);
}

export async function deleteNote(id: string): Promise<void> {
  const database = await getDb();
  await database.runAsync(`DELETE FROM notes WHERE id = ?`, id);
}
