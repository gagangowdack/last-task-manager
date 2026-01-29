import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState } from 'react';

export default function VerifyOtp() {
  const [otp, setOtp] = useState('');

  if (otp.length !== 6) {
  alert('OTP must be 6 digits');
  return;
}

if (!/^\d+$/.test(otp)) {
  alert('OTP must contain only numbers');
  return;
}


  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.card}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.sub}>Enter the 6-digit OTP sent to your email</Text>

        <TextInput
          value={otp}
          onChangeText={setOtp}
          keyboardType="number-pad"
          maxLength={6}
          style={styles.input}
          placeholder="Enter OTP"
          placeholderTextColor="#777"
        />

        <TouchableOpacity
          style={styles.primary}
          onPress={() => router.push('/reset-password')}
        >
          <Text style={styles.primaryText}>Verify</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'center', backgroundColor: '#0f0f14' },
  card: { backgroundColor: '#1c1c34', margin: 16, padding: 24, borderRadius: 20 },
  title: { color: '#ffd400', fontSize: 26, fontWeight: 'bold' },
  sub: { color: '#aaa', marginVertical: 10 },
  input: {
    backgroundColor: '#12121c',
    color: '#fff',
    padding: 14,
    borderRadius: 14,
    marginTop: 16,
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 6,
  },
  primary: {
    backgroundColor: '#ffd400',
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
  },
  primaryText: { fontWeight: 'bold', textAlign: 'center' },
});
