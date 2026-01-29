import { Text, Pressable, StyleSheet } from "react-native";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function PrimaryButton({ label, onPress, disabled }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, disabled && styles.disabled]}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#f5c400",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
