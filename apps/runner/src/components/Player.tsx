import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { LANE_CENTERS, PLAYER_SIZE, PLAYER_Y, PLAYER_LANE_ANIM_MS } from "@/game/constants";
import { tokens } from "@/theme/tokens";
import type { Lane } from "@/game/types";

interface PlayerProps {
  lane: Lane;
  isHit: boolean;
}

export function Player({ lane, isHit }: PlayerProps) {
  const xAnim = useRef(new Animated.Value(LANE_CENTERS[lane])).current;
  const hitAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(xAnim, {
      toValue: LANE_CENTERS[lane],
      useNativeDriver: true,
      damping: 18,
      stiffness: 220,
      mass: 0.8,
    }).start();
  }, [lane, xAnim]);

  useEffect(() => {
    if (!isHit) return;
    Animated.sequence([
      Animated.timing(hitAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
      Animated.timing(hitAnim, { toValue: 0, duration: 80, useNativeDriver: true }),
      Animated.timing(hitAnim, { toValue: 1, duration: 80, useNativeDriver: true }),
      Animated.timing(hitAnim, { toValue: 0, duration: 120, useNativeDriver: true }),
    ]).start();
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.8, duration: 80, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 10, stiffness: 200 }),
    ]).start();
  }, [isHit, hitAnim, scaleAnim]);

  const translateX = xAnim.interpolate({
    inputRange: [0, 1000],
    outputRange: [-PLAYER_SIZE / 2, 1000 - PLAYER_SIZE / 2],
  });

  const opacity = hitAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0.2],
  });

  return (
    <Animated.View
      style={[
        styles.player,
        {
          transform: [{ translateX }, { scale: scaleAnim }],
          top: PLAYER_Y - PLAYER_SIZE / 2,
          opacity,
        },
      ]}
      accessible
      accessibilityLabel="Player character"
      accessibilityRole="image"
    >
      {/* Glow ring */}
      <View style={styles.glow} />
      {/* Body */}
      <View style={styles.body}>
        {/* Visor */}
        <View style={styles.visor} />
      </View>
      {/* Trail */}
      <View style={styles.trail} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  player: {
    position: "absolute",
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    position: "absolute",
    width: PLAYER_SIZE + 16,
    height: PLAYER_SIZE + 16,
    borderRadius: (PLAYER_SIZE + 16) / 2,
    backgroundColor: tokens.colors.playerGlow,
    opacity: 0.2,
  },
  body: {
    width: PLAYER_SIZE - 8,
    height: PLAYER_SIZE - 8,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.player,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: tokens.colors.player,
    shadowOpacity: 0.8,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
  },
  visor: {
    width: (PLAYER_SIZE - 8) * 0.55,
    height: 7,
    borderRadius: 4,
    backgroundColor: tokens.colors.background,
    opacity: 0.6,
  },
  trail: {
    position: "absolute",
    bottom: -14,
    width: 6,
    height: 18,
    borderRadius: 3,
    backgroundColor: tokens.colors.playerTrail,
    opacity: 0.5,
  },
});
