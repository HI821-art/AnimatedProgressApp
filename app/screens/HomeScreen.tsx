import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ProgressBar from '../components/ProgressBar';

export default function HomeScreen() {
  const [progress, setProgress] = useState<number>(0);

  const handleNext = () => {
    if (progress >= 100) {
      setProgress(0);
    } else {
      setProgress((p) => Math.min(100, p + 25));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Animations — Reanimated</Text>
        <Text style={styles.subtitle}>Progress Bar (TypeScript)</Text>
      </View>

      <ProgressBar progress={progress} />

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>{progress >= 100 ? '🔄 Reset' : '➡️ Next'}</Text>
      </TouchableOpacity>

      <View style={styles.statusRow}>
        <Text style={styles.statusLabel}>Status:</Text>
        <Text style={styles.statusText}>
          {progress === 0 && '🔴 Початок'}
          {progress === 25 && '🟠 Чверть'}
          {progress === 50 && '🟡 Половина'}
          {progress === 75 && '🟢 Майже готово'}
          {progress === 100 && '✅ Завершено'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  subtitle: {
    color: '#6B7280',
  },
  button: {
    alignSelf: 'center',
    marginTop: 24,
    backgroundColor: '#4F46E5',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  statusRow: {
    marginTop: 18,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  statusLabel: {
    color: '#6B7280',
    marginRight: 6,
  },
  statusText: {
    fontWeight: '700',
    color: '#111827',
  },
});