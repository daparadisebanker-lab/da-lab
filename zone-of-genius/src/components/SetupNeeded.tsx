import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, space } from '@/theme';

/** Shown when .env is missing, so a fresh checkout explains itself instead of crashing. */
export function SetupNeeded() {
  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.box}>
        <Text style={styles.title}>Almost there</Text>
        <Text style={styles.body}>
          Copy .env.example to .env, add your Supabase project URL and publishable key, then
          restart with "npx expo start".
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg, justifyContent: 'center' },
  box: { padding: space.xl, gap: space.md },
  title: { color: colors.text, fontSize: 24, fontWeight: '700' },
  body: { color: colors.textMuted, fontSize: 16, lineHeight: 22 },
});
