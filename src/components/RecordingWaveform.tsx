import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors } from '../constants/colors';

interface Props {
  metering: number;
  isRecording: boolean;
}

const BAR_COUNT = 7;
const MAX_HEIGHT = 60;
const MIN_HEIGHT = 6;
const BAR_FACTORS = [0.5, 0.7, 0.9, 1.0, 0.9, 0.7, 0.5];

function normalize(db: number): number {
  return Math.max(0, Math.min(1, (db + 60) / 60));
}

function Bar({ factor, metering }: { factor: number; metering: number }) {
  const height = useSharedValue(MIN_HEIGHT);

  useEffect(() => {
    const level = normalize(metering);
    const target = MIN_HEIGHT + (MAX_HEIGHT - MIN_HEIGHT) * level * factor;
    height.value = withSpring(target, { damping: 12, stiffness: 180 });
  }, [metering]);

  const style = useAnimatedStyle(() => ({
    height: height.value,
  }));

  return <Animated.View style={[styles.bar, style]} />;
}

export default function RecordingWaveform({ metering, isRecording }: Props) {
  return (
    <View style={styles.container}>
      {BAR_FACTORS.map((factor, i) => (
        <Bar
          key={i}
          factor={factor}
          metering={isRecording ? metering : -160}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    height: MAX_HEIGHT + 20,
  },
  bar: {
    width: 5,
    borderRadius: 3,
    backgroundColor: colors.danger,
  },
});
