import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import Stepper from "@/components/Stepper";


export default function RegisterStep3() {
  const [accepted, setAccepted] = useState(false);

  return (
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.step}>Step 3 of 3</Text>
        <Text style={styles.title}>Terms & Conditions</Text>

          <Stepper step={3} />

        {/* TERMS CONTENT */}
        <ScrollView
          style={styles.termsBox}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.sectionTitle}>Terms and Conditions</Text>
          <Text style={styles.text}>
            By creating an account, you agree to:
          </Text>

          <Text style={styles.bullet}>• Use the service for lawful purposes only</Text>
          <Text style={styles.bullet}>• Maintain the confidentiality of your account</Text>
          <Text style={styles.bullet}>• Accept responsibility for all activities under your account</Text>
          <Text style={styles.bullet}>• Not attempt to gain unauthorized access</Text>
          <Text style={styles.bullet}>• Comply with all applicable laws and regulations</Text>
        </ScrollView>

        {/* CHECKBOX */}
        <TouchableOpacity
          style={styles.checkboxRow}
          onPress={() => setAccepted(!accepted)}
          activeOpacity={0.8}
        >
          <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
            {accepted && <Text style={styles.check}>✓</Text>}
          </View>
          <Text style={styles.checkboxText}>
            I agree to the Terms and Conditions and Privacy Policy
          </Text>
        </TouchableOpacity>

        {/* CREATE ACCOUNT BUTTON */}
        <TouchableOpacity
          style={[styles.btn, !accepted && styles.btnDisabled]}
          disabled={!accepted}
          onPress={() => router.replace('/login')}
        >
          <Text style={styles.btnText}>Create Account</Text>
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
    maxHeight: '85%',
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

  /* TERMS */
  termsBox: {
    marginTop: 10,
    marginBottom: 16,
  },
  sectionTitle: {
    color: '#ccc',
    fontWeight: 'bold',
    marginBottom: 6,
  },
  text: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 8,
  },
  bullet: {
    color: '#ccc',
    fontSize: 14,
    marginBottom: 6,
  },

  /* CHECKBOX */
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#f1c40f',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#f1c40f',
  },
  check: {
    color: '#000',
    fontWeight: 'bold',
  },
  checkboxText: {
    color: '#ccc',
    flex: 1,
    fontSize: 13,
  },

  /* BUTTON */
  btn: {
    backgroundColor: '#f1c40f',
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 16,
  },
  btnDisabled: {
    opacity: 0.5,
  },
  btnText: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
