import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/theme/tokens";

interface StartScreenProps {
  highscore: number;
  onStart: () => void;
}

export function StartScreen({ highscore, onStart }: StartScreenProps) {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(-30)).current;
  const btnScale = useRef(new Animated.Value(0.8)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(titleSlide, { toValue: 0, useNativeDriver: true, damping: 14, stiffness: 120 }),
      Animated.spring(btnScale, { toValue: 1, useNativeDriver: true, damping: 10, stiffness: 150, delay: 300 }),
    ]).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.06, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [fadeAnim, titleSlide, btnScale, pulseAnim]);

  return (
    <Animated.View style={[styles.overlay, { opacity: fadeAnim }]}>
      <View style={[styles.content, { paddingTop: insets.top + tokens.spacing["2xl"] }]}>
        {/* Badge */}
        <Animated.View style={[styles.badge, { transform: [{ translateY: titleSlide }] }]}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText} accessibilityRole="text">ENDLESS RUNNER</Text>
        </Animated.View>

        {/* Title */}
        <Animated.Text
          style={[styles.title, { transform: [{ translateY: titleSlide }] }]}
          accessibilityRole="header"
        >
          RUNNER
        </Animated.Text>

        <Animated.Text
          style={[styles.subtitle, { transform: [{ translateY: titleSlide }], opacity: fadeAnim }]}
          accessibilityRole="text"
        >
          Swipe to dodge.{"\n"}Survive as long as you can.
        </Animated.Text>

        {/* Highscore */}
        {highscore > 0 && (
          <View style={styles.highscoreRow} accessible accessibilityLabel={`Personal best ${Math.floor(highscore)}`}>
            <Text style={styles.highscoreLabel}>PERSONAL BEST</Text>
            <Text style={styles.highscoreValue}>{Math.floor(highscore).toLocaleString()}</Text>
          </View>
        )}

        {/* CTA */}
        <Animated.View style={[styles.btnWrapper, { transform: [{ scale: btnScale }] }]}>
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Pressable
              style={({ pressed }) => [styles.startBtn, pressed && styles.startBtnPressed]}
              onPress={onStart}
              accessibilityRole="button"
              accessibilityLabel="Start game"
              accessibilityHint="Begins a new run"
            >
              <Text style={styles.startBtnText}>TAP TO RUN</Text>
            </Pressable>
          </Animated.View>
        </Animated.View>

        {/* Instructions */}
        <View style={styles.instructions}>
          <InstructionRow icon="←→" label="Swipe left / right to change lane" />
          <InstructionRow icon="♥" label={`3 lives — dodge to keep your combo`} />
          <InstructionRow icon="↑" label="Speed increases over time" />
        </View>
      </View>
    </Animated.View>
  );
}

function InstructionRow({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.instructionRow} accessible accessibilityLabel={label}>
      <Text style={styles.instructionIcon} accessibilityElementsHidden>{icon}</Text>
      <Text style={styles.instructionLabel}>{label}</Text>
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
    zIndex: 20,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: tokens.spacing.xl,
    paddingBottom: tokens.spacing["2xl"],
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.spacing.xs,
    backgroundColor: tokens.colors.accentDim,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: 5,
    borderRadius: tokens.radius.full,
    marginBottom: tokens.spacing.md,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: tokens.colors.accent,
  },
  badgeText: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.accent,
    letterSpacing: 2,
  },
  title: {
    fontSize: tokens.fontSize["5xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: -3,
    lineHeight: 72,
    textAlign: "center",
  },
  subtitle: {
    fontSize: tokens.fontSize.base,
    fontWeight: tokens.fontWeight.medium,
    color: tokens.colors.mutedAlt,
    textAlign: "center",
    lineHeight: 24,
    marginTop: tokens.spacing.sm,
    marginBottom: tokens.spacing.xl,
  },
  highscoreRow: {
    alignItems: "center",
    marginBottom: tokens.spacing.lg,
  },
  highscoreLabel: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.muted,
    letterSpacing: 2,
  },
  highscoreValue: {
    fontSize: tokens.fontSize["2xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.accent,
    marginTop: 2,
  },
  btnWrapper: {
    marginBottom: tokens.spacing.xl,
  },
  startBtn: {
    backgroundColor: tokens.colors.accent,
    paddingHorizontal: tokens.spacing["2xl"],
    paddingVertical: tokens.spacing.md,
    borderRadius: tokens.radius.full,
    shadowColor: tokens.colors.accent,
    shadowOpacity: 0.6,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 0 },
  },
  startBtnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  startBtnText: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: 3,
  },
  instructions: {
    gap: tokens.spacing.sm,
    alignItems: "flex-start",
    width: "100%",
    paddingHorizontal: tokens.spacing.sm,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: tokens.spacing.sm,
  },
  instructionIcon: {
    fontSize: tokens.fontSize.base,
    color: tokens.colors.accent,
    width: 28,
    textAlign: "center",
  },
  instructionLabel: {
    fontSize: tokens.fontSize.sm,
    color: tokens.colors.mutedAlt,
    fontWeight: tokens.fontWeight.medium,
  },
});
