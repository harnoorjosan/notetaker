import { useState, useCallback } from 'react';
import { getAllNotes } from '../services/database';
import { Note } from '../types';

export function useNotes(searchQuery: string = '') {
  const [notes, setNotes] = useState<Note[]>([]);

  const refresh = useCallback(async () => {
    const results = await getAllNotes(searchQuery);
    setNotes(results);
  }, [searchQuery]);

  return { notes, refresh };
}
