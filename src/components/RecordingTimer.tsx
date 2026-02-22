import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

interface Props {
  seconds: number;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export default function RecordingTimer({ seconds }: Props) {
  return <Text style={styles.text}>{formatDuration(seconds)}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 52,
    fontWeight: '200',
    color: colors.text,
    fontVariant: ['tabular-nums'],
    letterSpacing: -2,
    marginTop: 8,
  },
});
