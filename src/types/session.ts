export interface MeasurementSession {
  sessionId: string;
  status: 'pending' | 'active';
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
}
