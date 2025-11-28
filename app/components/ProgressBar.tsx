import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';

type Props = { progress: number }; // 0..100

const COLORS = ['#EF4444', '#F59E0B', '#FBBF24', '#10B981'];

export default function ProgressBar({ progress }: Props) {
  const clamped = Math.max(0, Math.min(100, progress));
  const shared = useSharedValue(clamped / 100);

  useEffect(() => {
    shared.value = withTiming(clamped / 100, { duration: 600 });
  }, [clamped, shared]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${shared.value * 100}%`,
    backgroundColor: interpolateColor(shared.value, [0, 0.33, 0.66, 1], COLORS),
  }));

  const textStyle = useAnimatedStyle(() => ({
    color: interpolateColor(shared.value, [0, 1], [COLORS[0], COLORS[3]]),
    transform: [{ scale: withTiming(1 + shared.value * 0.2, { duration: 300 }) }],
  }));

  return (
    <>
      <Animated.Text style={[styles.percent, textStyle]}>{Math.round(clamped)}%</Animated.Text>

      <View style={styles.wrapper}>
        <View style={styles.track}>
          <Animated.View style={[styles.fill, barStyle]} />
        </View>

        <View style={styles.legend}>
          {[
            { c: COLORS[0], t: '0-25%' },
            { c: COLORS[1], t: '25-50%' },
            { c: COLORS[2], t: '50-75%' },
            { c: COLORS[3], t: '75-100%' },
          ].map((item) => (
            <View key={item.t} style={styles.legendItem}>
              <View style={[styles.dot, { backgroundColor: item.c }]} />
              <Text style={styles.legendLabel}>{item.t}</Text>
            </View>
          ))}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    alignItems: 'center',
  },
  track: {
    width: '100%',
    height: 40,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  percent: {
    fontSize: 48,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
  },
  legend: {
    marginTop: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 12,
    marginBottom: 8,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  legendLabel: {
    color: '#6B7280',
    marginLeft: 8,
  },
});