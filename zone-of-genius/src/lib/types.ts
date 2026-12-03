export type SlotStatus = 'open' | 'done' | 'partial' | 'missed';

export type Habit = {
  id: string;
  name: string;
  proof_type: string;
  proof_check: string;
  days: number[];
  slot_times: string[];
  duration_min: number;
  weekly_target_min: number;
  sort_order: number;
  active: boolean;
};

export type Slot = {
  id: string;
  habit_id: string;
  date: string;
  start_time: string | null;
  end_time: string | null;
  status: SlotStatus;
};

export type SlotWithHabit = Slot & { habit: Habit };
