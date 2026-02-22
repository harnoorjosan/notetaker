import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { ProcessingState } from '../types';
import { colors } from '../constants/colors';

interface Props {
  stage: ProcessingState;
}

const LABELS: Record<ProcessingState, string> = {
  idle: '',
  transcribing: 'Transcribing...',
  generating: 'Generating notes...',
  saving: 'Saving...',
  done: 'Done!',
  error: 'Something went wrong',
};

export default function LoadingOverlay({ stage }: Props) {
  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.label}>{LABELS[stage]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,254,245,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    alignItems: 'center',
    gap: 16,
  },
  label: {
    fontSize: 17,
    fontWeight: '500',
    color: colors.text,
  },
});
