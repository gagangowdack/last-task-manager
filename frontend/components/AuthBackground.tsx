import { View, StyleSheet, SafeAreaView } from "react-native";
import { ReactNode } from "react";

export default function AuthBackground({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0b0c10",
  },
  container: {
    flex: 1,
    backgroundColor: "#0b0c10",
    paddingHorizontal: 16, // ONE place only
    justifyContent: "flex-start",
  },
});
