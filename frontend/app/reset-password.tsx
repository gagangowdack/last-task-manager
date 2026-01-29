import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState } from 'react';

export default function ResetPassword() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.title}>Reset Password</Text>

        <TextInput
          placeholder="New Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.primary}
          onPress={() => router.replace('/login')}
        >
          <Text style={styles.primaryText}>Update Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', backgroundColor: '#0f0f14' },
  card: { backgroundColor: '#1c1c34', margin: 16, padding: 24, borderRadius: 20 },
  title: { color: '#ffd400', fontSize: 26, fontWeight: 'bold', marginBottom: 20 },
  input: {
    backgroundColor: '#12121c',
    color: '#fff',
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
  },
  primary: {
    backgroundColor: '#ffd400',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
  },
  primaryText: { fontWeight: 'bold', textAlign: 'center' },
});
