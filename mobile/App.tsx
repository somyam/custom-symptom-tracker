import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  SectionList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { parseTasks } from './src/api';
import { loadTasks, saveTasks } from './src/storage';
import { AREA_COLORS, AREA_LABELS, LIFE_AREAS, type Task } from './src/types';

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <TodayScreen />
    </SafeAreaProvider>
  );
}

function TodayScreen() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTasks().then(setTasks).catch(() => setError('Could not load saved tasks.'));
  }, []);

  const update = useCallback((next: Task[]) => {
    setTasks(next);
    saveTasks(next).catch(() => setError('Could not save your tasks.'));
  }, []);

  const planDay = async () => {
    Keyboard.dismiss();
    setLoading(true);
    setError(null);
    try {
      const parsed = await parseTasks(input);
      const stamp = Date.now();
      const added = parsed.map((task, i) => ({ ...task, id: `${stamp}-${i}`, done: false }));
      update([...tasks, ...added]);
      setInput('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  const toggle = (id: string) =>
    update(tasks.map(task => (task.id === id ? { ...task, done: !task.done } : task)));

  const sections = useMemo(
    () =>
      LIFE_AREAS.map(area => ({
        area,
        data: tasks.filter(task => task.area === area),
      })).filter(section => section.data.length > 0),
    [tasks],
  );

  return (
    <SafeAreaView style={styles.screen}>
      <SectionList
        sections={sections}
        keyExtractor={task => task.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Today</Text>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="What do you need to do today? Type it however it comes out."
              placeholderTextColor="#8A8A8E"
              multiline
              editable={!loading}
            />
            <Pressable
              style={[styles.button, (loading || !input.trim()) && styles.buttonDisabled]}
              onPress={planDay}
              disabled={loading || !input.trim()}>
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Plan my day</Text>
              )}
            </Pressable>
            {error && <Text style={styles.error}>{error}</Text>}
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.empty}>
            Your tasks will be sorted into the seven areas of your Wheel of Life.
          </Text>
        }
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <View style={[styles.dot, { backgroundColor: AREA_COLORS[section.area] }]} />
            <Text style={styles.sectionTitle}>{AREA_LABELS[section.area]}</Text>
            <Text style={styles.sectionCount}>
              {section.data.filter(task => task.done).length}/{section.data.length}
            </Text>
          </View>
        )}
        renderItem={({ item }) => <TaskRow task={item} onToggle={() => toggle(item.id)} />}
      />
    </SafeAreaView>
  );
}

function TaskRow({ task, onToggle }: { task: Task; onToggle: () => void }) {
  const meta = [
    task.timeOfDay,
    task.estimateMinutes ? `~${Math.round(task.estimateMinutes)} min` : null,
    task.priority === 'high' ? 'high priority' : null,
  ].filter(Boolean);

  return (
    <Pressable style={styles.row} onPress={onToggle}>
      <View
        style={[
          styles.checkbox,
          { borderColor: AREA_COLORS[task.area] },
          task.done && { backgroundColor: AREA_COLORS[task.area] },
        ]}>
        {task.done && <Text style={styles.check}>✓</Text>}
      </View>
      <View style={styles.rowText}>
        <Text style={[styles.rowTitle, task.done && styles.rowTitleDone]}>{task.title}</Text>
        {meta.length > 0 && <Text style={styles.rowMeta}>{meta.join(' · ')}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAFAF7' },
  content: { padding: 16, paddingBottom: 48 },
  title: { fontSize: 32, fontWeight: '700', color: '#1C1C1E', marginBottom: 12 },
  input: {
    minHeight: 110,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0DA',
    backgroundColor: '#FFFFFF',
    fontSize: 16,
    color: '#1C1C1E',
    textAlignVertical: 'top',
  },
  button: {
    marginTop: 12,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2A9D8F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  error: { marginTop: 12, color: '#C0392B', fontSize: 14 },
  empty: { marginTop: 32, textAlign: 'center', color: '#6B6B70', fontSize: 15 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 4,
    backgroundColor: '#FAFAF7',
  },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  sectionTitle: { flex: 1, fontSize: 18, fontWeight: '600', color: '#1C1C1E' },
  sectionCount: { fontSize: 14, color: '#6B6B70' },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 16, color: '#1C1C1E' },
  rowTitleDone: { textDecorationLine: 'line-through', color: '#8A8A8E' },
  rowMeta: { marginTop: 2, fontSize: 13, color: '#6B6B70' },
});

export default App;
