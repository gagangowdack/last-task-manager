import React, { useState } from "react";
import {
  Text,
  TextInput,
  StyleSheet,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";

import AuthBackground from "@/components/AuthBackground";
import AuthCard from "@/components/AuthCard";
import Stepper from "@/components/Stepper";
import PrimaryButton from "@/components/PrimaryButton";

export default function RegisterStep1() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const isValid = name.trim().length >= 2 && email.includes("@");

  return (
    <AuthBackground>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scroll}
        >
          <AuthCard>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join AVAIO Digital World and boost your productivity
            </Text>

           <Stepper step={1} />

            <View style={styles.inputWrapper}>
              <TextInput
                placeholder="Full Name"
                placeholderTextColor="#777"
                value={name}
                onChangeText={setName}
                style={styles.input}
              />
            </View>

            <View style={[styles.inputWrapper, email && styles.active]}>
              <TextInput
                placeholder="Email Address"
                placeholderTextColor="#777"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            {/* ✅ FIXED ACTIONS */}
            <View style={styles.actions}>
              <PrimaryButton
                label="Continue →"
                onPress={() => router.push("/register/account")}
                disabled={!isValid}
              />

              <Text
                style={styles.back}
                onPress={() => router.replace("/login")}
              >
                ← Back to Login
              </Text>
            </View>

            <Text
              style={styles.footer}
              onPress={() => router.replace("/login")}
            >
              ➜ Already have an account? Login here
            </Text>
        

          </AuthCard>
        </ScrollView>
      </KeyboardAvoidingView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 24,
  },
  title: {
    color: "#f5c400",
    fontSize: 30,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#aaa",
    marginTop: 6,
    marginBottom: 18,
  },
  inputWrapper: {
    backgroundColor: "#121212",
    borderRadius: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: "#2e2e3e",
  },
  active: {
    borderColor: "#f5c400",
  },
  input: {
    padding: 16,
    color: "#fff",
    fontSize: 15,
  },

  /* ✅ STANDARD ACTION LAYOUT */
  actions: {
    marginTop: 26,
    gap: 14,               // spacing between button & text
  },
  back: {
    color: "#aaa",
    textAlign: "center",   // centered secondary action
  },

  footer: {
    marginTop: 24,
    color: "#f5c400",
    textAlign: "center",
  },
});
