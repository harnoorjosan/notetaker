import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

interface Props {
  onPress: () => void;
  disabled?: boolean;
}

export default function StopButton({ onPress, disabled }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[styles.outer, disabled && styles.disabled]}
    >
      <View style={styles.square} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    shadowColor: colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  square: {
    width: 28,
    height: 28,
    borderRadius: 5,
    backgroundColor: colors.white,
  },
  disabled: {
    opacity: 0.5,
  },
});
