import { useState, useEffect } from 'react';
import { getNoteById } from '../services/database';
import { Note } from '../types';

export function useNoteDetail(id: string) {
  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    getNoteById(id).then(setNote);
  }, [id]);

  return { note };
}
