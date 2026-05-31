import React, { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/theme/tokens";

interface DeathScreenProps {
  score: number;
  highscore: number;
  isNewHighscore: boolean;
  onRestart: () => void;
}

export function DeathScreen({ score, highscore, isNewHighscore, onRestart }: DeathScreenProps) {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const badgeScale = useRef(new Animated.Value(0)).current;
  const btnScale = useRef(new Animated.Value(0.85)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Screen shake on death
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 8, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -4, duration: 40, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 40, useNativeDriver: true }),
    ]).start();

    Animated.sequence([
      Animated.delay(120),
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, damping: 14, stiffness: 120 }),
      ]),
    ]).start();

    if (isNewHighscore) {
      Animated.sequence([
        Animated.delay(600),
        Animated.spring(badgeScale, { toValue: 1, useNativeDriver: true, damping: 8, stiffness: 180 }),
      ]).start();
    }

    Animated.sequence([
      Animated.delay(400),
      Animated.spring(btnScale, { toValue: 1, useNativeDriver: true, damping: 10, stiffness: 160 }),
    ]).start();
  }, [fadeAnim, slideAnim, badgeScale, btnScale, shakeAnim, isNewHighscore]);

  return (
    <Animated.View
      style={[
        styles.overlay,
        { transform: [{ translateX: shakeAnim }] },
      ]}
    >
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            paddingTop: insets.top + tokens.spacing.xl,
            paddingBottom: insets.bottom + tokens.spacing.xl,
          },
        ]}
      >
        {/* Title */}
        <Text style={styles.overLabel} accessibilityRole="text">GAME OVER</Text>

        {/* New highscore badge */}
        {isNewHighscore && (
          <Animated.View
            style={[styles.newHighBadge, { transform: [{ scale: badgeScale }] }]}
            accessible
            accessibilityLabel="New personal best!"
          >
            <Text style={styles.newHighText}>NEW BEST</Text>
          </Animated.View>
        )}

        {/* Score */}
        <View style={styles.scoreBlock} accessible accessibilityLabel={`Final score ${Math.floor(score)}`}>
          <Text style={styles.scoreLabel}>SCORE</Text>
          <Text style={styles.scoreValue}>{Math.floor(score).toLocaleString()}</Text>
        </View>

        {/* Highscore */}
        <View style={styles.divider} />
        <View style={styles.bestBlock} accessible accessibilityLabel={`Personal best ${Math.floor(highscore)}`}>
          <Text style={styles.bestLabel}>PERSONAL BEST</Text>
          <Text style={styles.bestValue}>{Math.floor(highscore).toLocaleString()}</Text>
        </View>

        <View style={styles.spacer} />

        {/* Restart */}
        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <Pressable
            style={({ pressed }) => [styles.restartBtn, pressed && styles.restartBtnPressed]}
            onPress={onRestart}
            accessibilityRole="button"
            accessibilityLabel="Play again"
            accessibilityHint="Starts a new run"
          >
            <Text style={styles.restartBtnText}>PLAY AGAIN</Text>
          </Pressable>
        </Animated.View>
      </Animated.View>
    </Animated.View>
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
  },
  overLabel: {
    fontSize: tokens.fontSize["3xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.danger,
    letterSpacing: -1,
    textAlign: "center",
    marginBottom: tokens.spacing.md,
  },
  newHighBadge: {
    backgroundColor: tokens.colors.warning,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.xs,
    borderRadius: tokens.radius.full,
    marginBottom: tokens.spacing.md,
    shadowColor: tokens.colors.warning,
    shadowOpacity: 0.6,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  newHighText: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.background,
    letterSpacing: 2,
  },
  scoreBlock: {
    alignItems: "center",
    marginTop: tokens.spacing.md,
  },
  scoreLabel: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.muted,
    letterSpacing: 2,
  },
  scoreValue: {
    fontSize: tokens.fontSize["4xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: -2,
    marginTop: 4,
  },
  divider: {
    width: 40,
    height: 1,
    backgroundColor: tokens.colors.muted,
    opacity: 0.3,
    marginVertical: tokens.spacing.md,
  },
  bestBlock: {
    alignItems: "center",
  },
  bestLabel: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.muted,
    letterSpacing: 2,
  },
  bestValue: {
    fontSize: tokens.fontSize["2xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.accent,
    marginTop: 2,
  },
  spacer: {
    flex: 1,
  },
  restartBtn: {
    backgroundColor: tokens.colors.danger,
    paddingHorizontal: tokens.spacing["2xl"],
    paddingVertical: tokens.spacing.md,
    borderRadius: tokens.radius.full,
    shadowColor: tokens.colors.danger,
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  restartBtnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
  restartBtnText: {
    fontSize: tokens.fontSize.lg,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: 3,
  },
});
