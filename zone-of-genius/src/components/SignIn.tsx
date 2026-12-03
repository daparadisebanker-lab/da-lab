import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { supabase } from '@/lib/supabase';
import { colors, radius, space } from '@/theme';

export function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function run(mode: 'in' | 'up') {
    setBusy(true);
    setMessage(null);
    const creds = { email: email.trim(), password };
    const { data, error } =
      mode === 'in'
        ? await supabase.auth.signInWithPassword(creds)
        : await supabase.auth.signUp(creds);
    setBusy(false);
    if (error) setMessage(error.message);
    else if (mode === 'up' && !data.session)
      setMessage('Check your email to confirm, then sign in here.');
  }

  const ready = email.includes('@') && password.length >= 6 && !busy;

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView behavior="padding" style={styles.inner}>
        <Text style={styles.brand}>ZONE OF GENIUS</Text>
        <Text style={styles.tagline}>Someone is waiting for you.</Text>

        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor={colors.textMuted}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password (6+ characters)"
            placeholderTextColor={colors.textMuted}
            secureTextEntry
            autoComplete="password"
            value={password}
            onChangeText={setPassword}
          />
          <Pressable
            style={[styles.button, !ready && styles.disabled]}
            disabled={!ready}
            onPress={() => run('in')}
          >
            {busy ? (
              <ActivityIndicator color={colors.accentText} />
            ) : (
              <Text style={styles.buttonText}>Sign in</Text>
            )}
          </Pressable>
          <Pressable disabled={!ready} onPress={() => run('up')}>
            <Text style={[styles.link, !ready && styles.disabled]}>First time? Create account</Text>
          </Pressable>
          {message && <Text style={styles.message}>{message}</Text>}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  inner: { flex: 1, justifyContent: 'center', padding: space.xl },
  brand: { color: colors.accent, fontSize: 28, fontWeight: '800', letterSpacing: 3 },
  tagline: { color: colors.textMuted, fontSize: 16, marginTop: space.sm, marginBottom: space.xxl },
  form: { gap: space.md },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.md,
    color: colors.text,
    fontSize: 16,
    paddingHorizontal: space.lg,
    paddingVertical: 14,
  },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: space.sm,
  },
  buttonText: { color: colors.accentText, fontSize: 16, fontWeight: '700' },
  link: { color: colors.text, textAlign: 'center', paddingVertical: space.sm },
  disabled: { opacity: 0.4 },
  message: { color: colors.status.partial, textAlign: 'center' },
});
