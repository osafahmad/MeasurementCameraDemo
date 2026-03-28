import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { MeasurementSession } from '../types/session';
import { formatDate } from '../utils/formatDate';

interface Props {
  session: MeasurementSession | null;
  errorMessage: string | null;
}

export function SessionInfo({ session, errorMessage }: Props) {
  if (!session && !errorMessage) return null;

  if (errorMessage) {
    return (
      <View style={[styles.card, styles.errorCard]}>
        <Text style={styles.errorText}>{errorMessage}</Text>
      </View>
    );
  }

  if (!session) return null;

  return (
    <View style={[styles.card, styles.successCard]}>
      <Row label="Session ID" value={session.sessionId} />
      <Row label="Status" value={session.status.toUpperCase()} valueStyle={styles.statusText} />
      <Row label="Created At" value={formatDate(session.createdAt)} />
    </View>
  );
}

function Row({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: object;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, valueStyle]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    padding: 16,
    borderRadius: 10,
    borderLeftWidth: 4,
    gap: 4,
  },
  successCard: {
    backgroundColor: '#f0fdf4',
    borderLeftColor: '#22c55e',
  },
  errorCard: {
    backgroundColor: '#fef2f2',
    borderLeftColor: '#ef4444',
  },
  row: {
    marginBottom: 8,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  value: {
    fontSize: 14,
    color: '#111827',
  },
  statusText: {
    color: '#16a34a',
    fontWeight: '700',
  },
  errorText: {
    fontSize: 14,
    color: '#dc2626',
  },
});
