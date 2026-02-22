import { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { useNotes } from '../src/hooks/useNotes';
import NoteCard from '../src/components/NoteCard';
import SearchBar from '../src/components/SearchBar';
import EmptyState from '../src/components/EmptyState';
import { colors } from '../src/constants/colors';

export default function NotesListScreen() {
  const [query, setQuery] = useState('');
  const { notes, refresh } = useNotes(query);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} />
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onPress={() => router.push(`/note/${item.id}`)}
          />
        )}
        ListEmptyComponent={<EmptyState />}
      />
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/recording')}
        activeOpacity={0.85}
      >
        <Text style={styles.fabIcon}>🎙</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  fab: {
    position: 'absolute',
    bottom: 36,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 26,
  },
});
