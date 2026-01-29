import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export default function StatCard({ title, value, color }: any) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={[styles.value, { color }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 14,
  },
  title: {
    color: colors.muted,
    fontSize: 13,
  },
  value: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 8,
  },
});
