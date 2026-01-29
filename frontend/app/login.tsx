import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

export default function LoginScreen(): JSX.Element {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [secure, setSecure] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  const [dateTime, setDateTime] = useState<string>('');
  const [ipAddress, setIpAddress] = useState<string>('Fetching...');
  const [lastLogin, setLastLogin] = useState<string>('');

  /* ✅ CLEAR OLD LOGIN STATE (IMPORTANT) */
  useEffect(() => {
    const resetAuth = async () => {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
    };
    resetAuth();
  }, []);

  /* ================= LIVE DATE & TIME ================= */
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setDateTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  /* ================= FETCH PUBLIC IP ================= */
  useEffect(() => {
    fetch('https://api.ipify.org?format=json')
      .then(res => res.json())
      .then((data: { ip: string }) => setIpAddress(data.ip))
      .catch(() => setIpAddress('Unavailable'));
  }, []);

  /* ================= LOAD LAST LOGIN ================= */
  useEffect(() => {
    const loadLastLogin = async () => {
      const stored = await AsyncStorage.getItem('lastLoginTime');
      if (stored) setLastLogin(stored);
    };
    loadLastLogin();
  }, []);

  /* ================= LOGIN HANDLER ================= */
 const handleLogin = async () => {
  if (!email || !password) {
    Alert.alert('Error', 'Please enter both email and password');
    return;
  }

  const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL;

  console.log('LOGIN CLICKED');
  console.log('BACKEND URL:', backendUrl);

  if (!backendUrl) {
    Alert.alert(
      'Configuration Error',
      'EXPO_PUBLIC_BACKEND_URL is not defined. Check your .env file.'
    );
    return;
  }

  setLoading(true);

  try {
    // ⏱ Timeout protection (5s)
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(backendUrl+'/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    console.log('LOGIN RESPONSE STATUS:', res.status);

    const data = await res.json();
    console.log('LOGIN RESPONSE DATA:', data);

    if (!res.ok) {
      Alert.alert('Login Failed', data.message || 'Invalid credentials');
      return;
    }

    // ✅ Save auth
    await AsyncStorage.setItem('token', data.token);
    await AsyncStorage.setItem('user', JSON.stringify(data.user));
    await AsyncStorage.setItem('lastLoginTime', dateTime);

    // ✅ Role-based routing
    if (data.user?.role === 'admin') {
      router.replace('/admin/dashboard');
    } else {
      router.replace('/(tabs)');
    }

  } catch (err: any) {
    console.error('LOGIN ERROR:', err);

    if (err.name === 'AbortError') {
      Alert.alert('Timeout', 'Server is not responding (5s timeout)');
    } else {
      Alert.alert(
        'Network Error',
        'Could not connect to the server. Check backend & Wi-Fi.'
      );
    }
  } finally {
    setLoading(false); // 🔥 spinner ALWAYS stops
  }
};


  return (
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.dateTime}>{dateTime} IST</Text>

        {/* ✅ FIXED ALIGNMENT */}
        <View style={styles.secureBox}>
          <Text style={styles.secureText}>🔐 Secure Login | IP:</Text>
          <View style={styles.ipBadge}>
            <Text style={styles.ipText}>{ipAddress}</Text>
          </View>
        </View>

        {lastLogin !== '' && (
          <Text style={styles.lastLogin}>⏱ Last Login: {lastLogin}</Text>
        )}

        <View style={styles.inputWrapper}>
          <Icon name="email-outline" size={20} color="#f1c40f" />
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Admin Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputWrapper}>
          <Icon name="lock" size={20} color="#f1c40f" />
          <TextInput
            value={password}
            onChangeText={setPassword}
            style={styles.passwordInput}
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={secure}
          />
          <TouchableOpacity onPress={() => setSecure(!secure)}>
            <Icon
              name={secure ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color="#aaa"
            />
          </TouchableOpacity>
        </View>

        {/* LOGIN BUTTON */}
        <TouchableOpacity 
          style={[styles.loginBtn, loading && { opacity: 0.7 }]} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#000" />
          ) : (
            <>
              <Icon name="login" size={20} color="#000" />
              <Text style={styles.loginText}>Login</Text>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.footer}>
          <TouchableOpacity onPress={() => router.push('/')}>
            <Text style={styles.footerText}>
              <Icon name="key" size={14} /> Forgot Password?
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.push('/RegisterScreen')}>
            <Text style={styles.footerText}>
              <Icon name="account-plus" size={14} /> Create Account
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#0f0f14',
    justifyContent: 'center',
  },
  card: {
    marginHorizontal: 24,
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 24,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  title: {
    color: '#f1c40f',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  dateTime: {
    color: '#ffd54f',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },

  /* ✅ ALIGNMENT FIX HERE */
  secureBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },

  secureText: {
    color: '#ccc',
    fontSize: 13,
  },
  ipBadge: {
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 6, // replaces gap
  },
  ipText: {
    color: '#ffd54f',
    fontSize: 13,
    fontWeight: '600',
  },
  lastLogin: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef4ff',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginTop: 14,
  },
  input: {
    flex: 1,
    color: '#000',
    fontSize: 15,
    paddingVertical: 14,
  },
  passwordInput: {
    flex: 1,
    color: '#000',
    fontSize: 15,
    paddingVertical: 14,
  },
  loginBtn: {
    flexDirection: 'row',
    backgroundColor: '#f1c40f',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 24,
  },
  loginText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  footerText: {
    color: '#f1c40f',
    fontSize: 13,
  },
});