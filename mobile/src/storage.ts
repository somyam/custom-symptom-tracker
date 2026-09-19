import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Task } from './types';

export function todayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `tasks:${now.getFullYear()}-${month}-${day}`;
}

export async function loadTasks(): Promise<Task[]> {
  const raw = await AsyncStorage.getItem(todayKey());
  return raw ? JSON.parse(raw) : [];
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(todayKey(), JSON.stringify(tasks));
}
