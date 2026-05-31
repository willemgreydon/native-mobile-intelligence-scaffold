import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { tokens } from "@/theme/tokens";
import { INITIAL_LIVES } from "@/game/constants";

interface HUDProps {
  score: number;
  highscore: number;
  lives: number;
  combo: number;
  dodgeStreak: number;
}

function ScoreDisplay({ score, highscore }: { score: number; highscore: number }) {
  const popAnim = useRef(new Animated.Value(1)).current;
  const prevScore = useRef(score);

  useEffect(() => {
    if (score !== prevScore.current) {
      prevScore.current = score;
      Animated.sequence([
        Animated.timing(popAnim, { toValue: 1.15, duration: 60, useNativeDriver: true }),
        Animated.spring(popAnim, { toValue: 1, useNativeDriver: true, damping: 12, stiffness: 300 }),
      ]).start();
    }
  }, [score, popAnim]);

  return (
    <View style={styles.scoreBlock} accessible accessibilityLabel={`Score ${Math.floor(score)}`}>
      <Animated.Text
        style={[styles.scoreValue, { transform: [{ scale: popAnim }] }]}
        accessibilityElementsHidden
      >
        {Math.floor(score).toLocaleString()}
      </Animated.Text>
      {highscore > 0 && (
        <Text style={styles.highscoreLabel} accessibilityLabel={`Best ${Math.floor(highscore)}`}>
          BEST {Math.floor(highscore).toLocaleString()}
        </Text>
      )}
    </View>
  );
}

function LivesDisplay({ lives }: { lives: number }) {
  return (
    <View style={styles.livesRow} accessible accessibilityLabel={`${lives} lives remaining`}>
      {Array.from({ length: INITIAL_LIVES }, (_, i) => (
        <View
          key={i}
          style={[styles.lifeOrb, i < lives ? styles.lifeOrbActive : styles.lifeOrbDead]}
        />
      ))}
    </View>
  );
}

function ComboTag({ combo, dodgeStreak }: { combo: number; dodgeStreak: number }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const visible = combo >= 2;

  useEffect(() => {
    if (visible) {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        damping: 10,
        stiffness: 200,
      }).start();
    } else {
      Animated.timing(scaleAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start();
    }
  }, [visible, scaleAnim]);

  return (
    <Animated.View
      style={[styles.comboTag, { transform: [{ scale: scaleAnim }], opacity: scaleAnim }]}
      accessible
      accessibilityLabel={`Combo x${combo}, ${dodgeStreak} streak`}
    >
      <Text style={styles.comboText}>x{combo} COMBO</Text>
      <View style={styles.comboBar}>
        <View
          style={[
            styles.comboFill,
            { width: `${Math.min((dodgeStreak / 10) * 100, 100)}%` },
          ]}
        />
      </View>
    </Animated.View>
  );
}

export function HUD({ score, highscore, lives, combo, dodgeStreak }: HUDProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + tokens.spacing.sm }]} pointerEvents="none">
      <View style={styles.topRow}>
        <LivesDisplay lives={lives} />
        <ScoreDisplay score={score} highscore={highscore} />
      </View>
      <View style={styles.comboRow}>
        <ComboTag combo={combo} dodgeStreak={dodgeStreak} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: tokens.spacing.md,
    zIndex: 10,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  scoreBlock: {
    alignItems: "flex-end",
  },
  scoreValue: {
    fontSize: tokens.fontSize["3xl"],
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: -1,
    lineHeight: 42,
  },
  highscoreLabel: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.semibold,
    color: tokens.colors.muted,
    letterSpacing: 1.5,
    marginTop: 2,
  },
  livesRow: {
    flexDirection: "row",
    gap: tokens.spacing.xs,
    alignItems: "center",
    marginTop: tokens.spacing.xs,
  },
  lifeOrb: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  lifeOrbActive: {
    backgroundColor: tokens.colors.player,
    shadowColor: tokens.colors.player,
    shadowOpacity: 0.8,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  lifeOrbDead: {
    backgroundColor: tokens.colors.muted,
    opacity: 0.3,
  },
  comboRow: {
    alignItems: "center",
    marginTop: tokens.spacing.sm,
  },
  comboTag: {
    backgroundColor: tokens.colors.accentDim,
    paddingHorizontal: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xs,
    borderRadius: tokens.radius.full,
    alignItems: "center",
    gap: 4,
  },
  comboText: {
    fontSize: tokens.fontSize.xs,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    letterSpacing: 2,
  },
  comboBar: {
    width: 80,
    height: 3,
    backgroundColor: tokens.colors.overlay,
    borderRadius: 2,
    overflow: "hidden",
  },
  comboFill: {
    height: "100%",
    backgroundColor: tokens.colors.accent,
    borderRadius: 2,
  },
});
