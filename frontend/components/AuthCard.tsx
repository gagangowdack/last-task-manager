import { View, StyleSheet, Dimensions } from "react-native";
import { ReactNode } from "react";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function AuthCard({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1a1f33", // keep your card color
    borderRadius: 24,
    padding: 24,

    // 🔑 CRITICAL WIDTH FIX
    width: "100%",
    maxWidth: SCREEN_WIDTH - 32, // ✅ NEVER exceed screen width
    alignSelf: "center",

    // 🔒 SAFETY
    overflow: "hidden",
  },
});
