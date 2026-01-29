import { View, Text, StyleSheet } from "react-native";

export default function Stepper({ step }: { step: 1 | 2 | 3 }) {
  return (
    <View style={styles.container}>
      {/* STEP 1 */}
      <View style={styles.stepWrapper}>
        <View style={[styles.circle, step >= 1 && styles.active]}>
          <Text style={styles.number}>1</Text>
        </View>
        <Text style={styles.label}>Personal Info</Text>
      </View>

      {/* LINE 1 → 2 */}
      <View
        style={[
          styles.line,
          step >= 2 && styles.activeLine,
        ]}
      />

      {/* STEP 2 */}
      <View style={styles.stepWrapper}>
        <View style={[styles.circle, step >= 2 && styles.active]}>
          <Text style={styles.number}>2</Text>
        </View>
        <Text style={styles.label}>Account Setup</Text>
      </View>

      {/* LINE 2 → 3 */}
      <View
        style={[
          styles.line,
          step >= 3 && styles.activeLine,
        ]}
      />

      {/* STEP 3 */}
      <View style={styles.stepWrapper}>
        <View style={[styles.circle, step >= 3 && styles.active]}>
          <Text style={styles.number}>3</Text>
        </View>
        <Text style={styles.label}>Terms</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 24,
  },

  stepWrapper: {
    alignItems: "center",
    width: 80,
  },

  circle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#3a3d4f",
    justifyContent: "center",
    alignItems: "center",
  },

  active: {
    backgroundColor: "#f5c400",
  },

  number: {
    color: "#000",
    fontWeight: "bold",
  },

  label: {
    marginTop: 6,
    fontSize: 12,
    color: "#aaa",
    textAlign: "center",
  },

  /* CONNECTING LINE */
  line: {
    flex: 1,
    height: 2,
    backgroundColor: "#3a3d4f",
  },

  activeLine: {
    backgroundColor: "#f5c400",
  },
});
