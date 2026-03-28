import type { ApiResponse, MeasurementSession } from '../types/session';

const delay = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

export async function startMeasurementSession(): Promise<ApiResponse<MeasurementSession>> {
  await delay(1000 + Math.random() * 1000);

  if (Math.random() > 0.8) {
    return {
      success: false,
      message: 'Unable to start session. Please try again.',
    };
  }

  return {
    success: true,
    data: {
      sessionId: 'abc123',
      status: 'pending',
      createdAt: '2026-01-01T12:00:00Z',
    },
  };
}
