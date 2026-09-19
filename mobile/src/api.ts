import { Platform } from 'react-native';
import type { ParsedTask } from './types';

// The Android emulator reaches the host machine at 10.0.2.2. Physical devices
// and release builds need the deployed server URL instead.
const API_URL = Platform.OS === 'android' ? 'http://10.0.2.2:8787' : 'http://localhost:8787';

export async function parseTasks(text: string): Promise<ParsedTask[]> {
  const response = await fetch(`${API_URL}/v1/tasks/parse`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ text }),
  });

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(body?.error ?? `Request failed (${response.status}).`);
  }
  return body.tasks;
}
