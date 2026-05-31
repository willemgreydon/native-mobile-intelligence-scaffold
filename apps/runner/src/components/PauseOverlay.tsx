import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { tokens } from "@/theme/tokens";

interface PauseOverlayProps {
  onResume: () => void;
}

export function PauseOverlay({ onResume }: PauseOverlayProps) {
  return (
    <View style={styles.overlay} accessible accessibilityViewIsModal>
      <Text style={styles.label} accessibilityRole="header">PAUSED</Text>
      <Pressable
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        onPress={onResume}
        accessibilityRole="button"
        accessibilityLabel="Resume game"
      >
        <Text style={styles.btnText}>RESUME</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: tokens.colors.overlay,
    alignItems: "center",
    justifyContent: "center",
    gap: tokens.spacing.xl,
    zIndex: 20,
  },
  label: {
    fontSize: tokens.fontSize["3xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: -1,
  },
  btn: {
    backgroundColor: tokens.colors.accent,
    paddingHorizontal: tokens.spacing["2xl"],
    paddingVertical: tokens.spacing.md,
    borderRadius: tokens.radius.full,
  },
  btnPressed: {
    opacity: 0.85,
  },
  btnText: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: 3,
  },
});
