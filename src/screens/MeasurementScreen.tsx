import React, { useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CameraPreview } from '../components/CameraPreview';
import { SessionInfo } from '../components/SessionInfo';
import { startMeasurementSession } from '../services/sessionService';
import type { MeasurementSession } from '../types/session';

export function MeasurementScreen() {
  const insets = useSafeAreaInsets();

  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState<MeasurementSession | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleStart() {
    setIsLoading(true);
    setSession(null);
    setErrorMessage(null);

    try {
      const res = await startMeasurementSession();
      if (res.success && res.data) {
        setSession(res.data);
      } else {
        setErrorMessage(res.message ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setErrorMessage('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 32 },
      ]}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Measurement Session</Text>

      <CameraPreview />

      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonLoading]}
        onPress={handleStart}
        disabled={isLoading}
        activeOpacity={0.75}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" size="small" />
        ) : (
          <Text style={styles.buttonLabel}>Start Measurement Session</Text>
        )}
      </TouchableOpacity>

      <SessionInfo session={session} errorMessage={errorMessage} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 20,
  },
  button: {
    marginTop: 20,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonLoading: {
    backgroundColor: '#93c5fd',
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
