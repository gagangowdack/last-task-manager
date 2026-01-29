import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Stepper from "@/components/Stepper";

export default function RegisterStep2() {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&])[A-Za-z\d@$!%*?#&]{8,}$/;

  const isPasswordValid = passwordRegex.test(password);
  const isMatch = password === confirm && confirm.length > 0;
  const canProceed = isPasswordValid && isMatch;

  return (
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.step}>Step 2 of 3</Text>
        <Text style={styles.title}>Account Security</Text>

        <Stepper step={2} />


        {/* PASSWORD */}
        <View style={styles.inputWrapper}>
          <TextInput
            placeholder="Password"
            placeholderTextColor="#999"
            secureTextEntry={!showPassword}
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            style={styles.eye}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        {/* CONFIRM PASSWORD */}
        <View
          style={[
            styles.inputWrapper,
            confirm.length > 0 && !isMatch && styles.errorBorder,
          ]}
        >
          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#999"
            secureTextEntry={!showConfirm}
            style={styles.input}
            value={confirm}
            onChangeText={setConfirm}
          />
          <TouchableOpacity
            style={styles.eye}
            onPress={() => setShowConfirm(!showConfirm)}
          >
            <Ionicons
              name={showConfirm ? 'eye-off-outline' : 'eye-outline'}
              size={22}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        {/* 🔐 PASSWORD INSTRUCTIONS */}
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>* Password must be at least 8 characters long</Text>
          <Text style={styles.instructionText}>* Include at least one uppercase letter</Text>
          <Text style={styles.instructionText}>* Include at least one lowercase letter</Text>
          <Text style={styles.instructionText}>* Include at least one number</Text>
          <Text style={styles.instructionText}>* Include at least one special character</Text>
        </View>

        {/* NEXT BUTTON */}
        <TouchableOpacity
          style={[styles.btn, !canProceed && { opacity: 0.5 }]}
          disabled={!canProceed}
          onPress={() => router.push('/register/terms')}
        >
          <Text style={styles.btnText}>Next</Text>
        </TouchableOpacity>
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
    margin: 24,
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 24,
  },
  step: {
    color: '#aaa',
    fontSize: 12,
  },
  title: {
    color: '#f1c40f',
    fontSize: 22,
    marginVertical: 10,
  },

  /* INPUT */
  inputWrapper: {
    backgroundColor: '#eef4ff',
    borderRadius: 14,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 12,
  },
  input: {
    flex: 1,
    padding: 14,
    color: '#000',
  },
  eye: {
    padding: 4,
  },

  /* ERROR */
  errorBorder: {
    borderWidth: 1,
    borderColor: 'red',
  },

  /* PASSWORD INSTRUCTIONS */
  instructions: {
    marginTop: 14,
  },
  instructionText: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },

  /* BUTTON */
  btn: {
    backgroundColor: '#f1c40f',
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 16,
  },
  btnText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});

