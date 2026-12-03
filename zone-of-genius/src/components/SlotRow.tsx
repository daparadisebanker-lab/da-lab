import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatTime } from '@/lib/date';
import type { SlotStatus, SlotWithHabit } from '@/lib/types';
import { colors, radius, space } from '@/theme';

const LABEL: Record<SlotStatus, string> = {
  open: 'Open',
  done: 'Done',
  partial: 'Partial',
  missed: 'Missed',
};

type Props = {
  slot: SlotWithHabit;
  isNow: boolean;
  onPress: () => void;
};

export function SlotRow({ slot, isNow, onPress }: Props) {
  const tint = colors.status[slot.status];
  const time = slot.end_time
    ? `${formatTime(slot.start_time)}–${formatTime(slot.end_time)}`
    : formatTime(slot.start_time);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, isNow && styles.now, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${slot.habit.name}, ${time}, ${LABEL[slot.status]}`}
    >
      <View style={[styles.bar, { backgroundColor: tint }]} />
      <View style={styles.main}>
        <Text style={styles.time}>
          {time}
          {isNow ? '  ·  NOW' : ''}
        </Text>
        <Text style={styles.name}>{slot.habit.name}</Text>
        <Text style={styles.proof} numberOfLines={1}>
          Proof: {slot.habit.proof_type}
        </Text>
      </View>
      <View style={[styles.pill, { borderColor: tint }]}>
        <Text style={[styles.pillText, { color: tint }]}>{LABEL[slot.status]}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    paddingRight: space.md,
  },
  now: { borderColor: colors.accent },
  pressed: { backgroundColor: colors.surfaceRaised },
  bar: { width: 4, alignSelf: 'stretch' },
  main: { flex: 1, paddingVertical: space.md, paddingHorizontal: space.md, gap: 2 },
  time: { color: colors.textMuted, fontSize: 13, fontVariant: ['tabular-nums'] },
  name: { color: colors.text, fontSize: 17, fontWeight: '600' },
  proof: { color: colors.textMuted, fontSize: 13 },
  pill: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: space.sm + 2,
    paddingVertical: space.xs,
  },
  pillText: { fontSize: 12, fontWeight: '700' },
});
