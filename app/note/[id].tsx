import { ScrollView, Text, View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams, router, useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { useNoteDetail } from '../../src/hooks/useNoteDetail';
import { deleteNote } from '../../src/services/database';
import { colors } from '../../src/constants/colors';

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { note } = useNoteDetail(id);
  const navigation = useNavigation();

  useEffect(() => {
    if (!note) return;
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleDelete} style={{ paddingRight: 4 }}>
          <Text style={{ fontSize: 17, color: colors.danger }}>Delete</Text>
        </TouchableOpacity>
      ),
    });
  }, [note]);

  const handleDelete = () => {
    Alert.alert('Delete Note', 'This note will be permanently deleted.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await deleteNote(id);
          router.back();
        },
      },
    ]);
  };

  if (!note) return null;

  const date = new Date(note.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const time = new Date(note.createdAt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>{note.title}</Text>
      <Text style={styles.date}>
        {date} at {time}
        {note.duration > 0 && ` · ${Math.floor(note.duration / 60)}m ${note.duration % 60}s`}
      </Text>
      <View style={styles.divider} />
      <Text style={styles.body}>{note.content}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 48,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
    lineHeight: 30,
  },
  date: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
    marginBottom: 20,
  },
  body: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 26,
  },
});
