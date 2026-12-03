import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  AppState,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SlotRow } from '@/components/SlotRow';
import { addDays, formatDayTitle, localDateString, minutesOf } from '@/lib/date';
import { supabase } from '@/lib/supabase';
import type { SlotStatus, SlotWithHabit } from '@/lib/types';
import { colors, radius, space } from '@/theme';

/** Today screen: the day's slots in order, each open, done, partial or missed. */
export default function Today() {
  const [date, setDate] = useState(localDateString());
  const [slots, setSlots] = useState<SlotWithHabit[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nowMin, setNowMin] = useState(currentMinutes());

  const load = useCallback(async (d: string) => {
    setError(null);
    // Creates the day's slots from the weekly template (and seeds habits on first run).
    const made = await supabase.rpc('ensure_slots', { p_date: d });
    if (made.error) {
      setError(made.error.message);
      return;
    }
    const { data, error: e } = await supabase
      .from('slots')
      .select('id, habit_id, date, start_time, end_time, status, habit:habits(*)')
      .eq('date', d)
      .order('start_time', { ascending: true, nullsFirst: false });
    if (e) setError(e.message);
    else setSlots(sortSlots((data ?? []) as unknown as SlotWithHabit[]));
  }, []);

  useEffect(() => {
    setLoading(true);
    load(date).finally(() => setLoading(false));
  }, [date, load]);

  // Coming back to the app: jump to the real today if the day rolled over, and reload.
  useFocusEffect(
    useCallback(() => {
      const sub = AppState.addEventListener('change', (s) => {
        if (s !== 'active') return;
        setNowMin(currentMinutes());
        const today = localDateString();
        setDate((d) => (d < today ? today : d));
        load(date);
      });
      const tick = setInterval(() => setNowMin(currentMinutes()), 60_000);
      return () => {
        sub.remove();
        clearInterval(tick);
      };
    }, [date, load]),
  );

  async function onRefresh() {
    setRefreshing(true);
    await load(date);
    setRefreshing(false);
  }

  async function setStatus(slot: SlotWithHabit, status: SlotStatus) {
    const before = slot.status;
    setSlots((all) => all.map((s) => (s.id === slot.id ? { ...s, status } : s)));
    const { error: e } = await supabase.from('slots').update({ status }).eq('id', slot.id);
    if (e) {
      setSlots((all) => all.map((s) => (s.id === slot.id ? { ...s, status: before } : s)));
      Alert.alert('Could not save', e.message);
    }
  }

  // Phase 1: ticks are manual. Phase 2 replaces this with proof and the coach's verdict.
  function onPressSlot(slot: SlotWithHabit) {
    Alert.alert(slot.habit.name, `Proof: ${slot.habit.proof_type}\nCoach checks: ${slot.habit.proof_check}`, [
      { text: 'Done', onPress: () => setStatus(slot, 'done') },
      { text: 'Partial', onPress: () => setStatus(slot, 'partial') },
      { text: 'Missed', style: 'destructive', onPress: () => setStatus(slot, 'missed') },
      { text: 'Reset to open', onPress: () => setStatus(slot, 'open') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  }

  const today = localDateString();
  const isToday = date === today;
  const done = slots.filter((s) => s.status === 'done').length;
  const nowSlotId = isToday ? findNowSlot(slots, nowMin) : null;

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.brand}>ZONE OF GENIUS</Text>
          <Pressable onPress={() => supabase.auth.signOut()} hitSlop={12}>
            <Text style={styles.signOut}>Sign out</Text>
          </Pressable>
        </View>
        <View style={styles.dayNav}>
          <Pressable onPress={() => setDate(addDays(date, -1))} hitSlop={12} accessibilityLabel="Previous day">
            <Text style={styles.arrow}>‹</Text>
          </Pressable>
          <Pressable onPress={() => setDate(today)} style={styles.dayTitleWrap}>
            <Text style={styles.dayLabel}>{isToday ? 'Today' : date < today ? 'Past day' : 'Upcoming'}</Text>
            <Text style={styles.dayTitle}>{formatDayTitle(date)}</Text>
          </Pressable>
          <Pressable onPress={() => setDate(addDays(date, 1))} hitSlop={12} accessibilityLabel="Next day">
            <Text style={styles.arrow}>›</Text>
          </Pressable>
        </View>
        {slots.length > 0 && (
          <View style={styles.progressWrap}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${(done / slots.length) * 100}%` }]} />
            </View>
            <Text style={styles.progressText}>
              {done} of {slots.length} done
            </Text>
          </View>
        )}
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loader} color={colors.accent} />
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={onRefresh}>
            <Text style={styles.retry}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={slots}
          keyExtractor={(s) => s.id}
          contentContainerStyle={styles.list}
          ItemSeparatorComponent={() => <View style={{ height: space.sm }} />}
          renderItem={({ item }) => (
            <SlotRow slot={item} isNow={item.id === nowSlotId} onPress={() => onPressSlot(item)} />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.accent} />
          }
          ListEmptyComponent={<Text style={styles.empty}>Nothing planned for this day.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

function currentMinutes() {
  const n = new Date();
  return n.getHours() * 60 + n.getMinutes();
}

/** Timed slots by start time, "any time" habits last. */
function sortSlots(slots: SlotWithHabit[]) {
  return [...slots].sort((a, b) => {
    if (!a.start_time) return 1;
    if (!b.start_time) return -1;
    return minutesOf(a.start_time) - minutesOf(b.start_time) || a.habit.sort_order - b.habit.sort_order;
  });
}

/** The open slot happening right now, if any. */
function findNowSlot(slots: SlotWithHabit[], now: number): string | null {
  const hit = slots.find((s) => {
    if (!s.start_time || s.status !== 'open') return false;
    const start = minutesOf(s.start_time);
    const end = s.end_time ? minutesOf(s.end_time) : start + 30;
    return now >= start && now < (end > start ? end : 24 * 60);
  });
  return hit?.id ?? null;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  header: { paddingHorizontal: space.lg, paddingTop: space.sm, paddingBottom: space.lg, gap: space.lg },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  brand: { color: colors.accent, fontSize: 13, fontWeight: '800', letterSpacing: 2 },
  signOut: { color: colors.textMuted, fontSize: 13 },
  dayNav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { color: colors.text, fontSize: 36, lineHeight: 40, paddingHorizontal: space.sm },
  dayTitleWrap: { alignItems: 'center' },
  dayLabel: { color: colors.textMuted, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 },
  dayTitle: { color: colors.text, fontSize: 22, fontWeight: '700' },
  progressWrap: { gap: space.xs },
  progressTrack: { height: 6, borderRadius: radius.sm, backgroundColor: colors.surfaceRaised, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: colors.status.done },
  progressText: { color: colors.textMuted, fontSize: 13 },
  loader: { marginTop: space.xxl },
  list: { paddingHorizontal: space.lg, paddingBottom: space.xxl },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: space.xxl },
  errorBox: { padding: space.xl, gap: space.md, alignItems: 'center' },
  errorText: { color: colors.status.missed, textAlign: 'center' },
  retry: { color: colors.accent, fontWeight: '700' },
});
