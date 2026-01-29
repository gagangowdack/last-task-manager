import {
  Text,
  TextInput,
  StyleSheet,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Modal,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import AuthBackground from "@/components/AuthBackground";
import AuthCard from "@/components/AuthCard";
import PrimaryButton from "@/components/PrimaryButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);

  const router = useRouter();

  const sendOtp = () => {
    if (!email || !email.includes("@")) return;
    setShowOtpModal(true); // ✅ show custom alert
  };

  const verifyOtp = () => {
    if (otp.length !== 6) return;
    router.push("/reset-password");
  };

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
            <Text style={styles.title}>Reset Password</Text>

            <TextInput
              placeholder="Enter your email"
              placeholderTextColor="#777"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />

            <PrimaryButton
              label="Send OTP"
              onPress={sendOtp}
              disabled={!email.includes("@")}
            />

            <Text style={styles.back} onPress={() => router.replace("/login")}>
              ← Back to Login
            </Text>
          </AuthCard>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* 🔐 OTP ALERT MODAL */}
      <Modal
        transparent
        animationType="fade"
        visible={showOtpModal}
        onRequestClose={() => setShowOtpModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Verify OTP</Text>
            <Text style={styles.modalText}>
              A 6-digit OTP has been sent to your email
            </Text>

            <TextInput
              placeholder="Enter 6-digit OTP"
              placeholderTextColor="#777"
              keyboardType="numeric"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              style={styles.otpInput}
            />

            <TouchableOpacity
              style={[
                styles.verifyBtn,
                otp.length !== 6 && { opacity: 0.5 },
              ]}
              disabled={otp.length !== 6}
              onPress={verifyOtp}
            >
              <Text style={styles.verifyText}>Verify OTP</Text>
            </TouchableOpacity>

            <Text
              style={styles.close}
              onPress={() => setShowOtpModal(false)}
            >
              Cancel
            </Text>
          </View>
        </View>
      </Modal>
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
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#121212",
    borderRadius: 12,
    padding: 16,
    color: "#fff",
    marginBottom: 20,
  },
  back: {
    color: "#f5c400",
    marginTop: 18,
    textAlign: "center",
  },

  /* MODAL */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "85%",
    backgroundColor: "#1c1c34",
    borderRadius: 20,
    padding: 24,
  },
  modalTitle: {
    color: "#f5c400",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    color: "#ccc",
    textAlign: "center",
    marginVertical: 12,
  },
  otpInput: {
    backgroundColor: "#121212",
    borderRadius: 12,
    padding: 16,
    color: "#fff",
    textAlign: "center",
    letterSpacing: 8,
    fontSize: 18,
    marginTop: 8,
  },
  verifyBtn: {
    backgroundColor: "#f5c400",
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 20,
  },
  verifyText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  close: {
    marginTop: 14,
    textAlign: "center",
    color: "#aaa",
  },
});
