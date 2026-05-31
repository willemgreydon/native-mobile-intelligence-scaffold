import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { LANE_CENTERS, OBSTACLE_WIDTH, OBSTACLE_HEIGHT } from "@/game/constants";
import { tokens } from "@/theme/tokens";
import type { Obstacle } from "@/game/types";

interface ObstacleViewProps {
  obstacle: Obstacle;
}

function BlockBody() {
  return (
    <View style={styles.blockBody}>
      <View style={styles.blockStripe} />
      <View style={styles.blockStripe} />
    </View>
  );
}

function SpikeBody() {
  return (
    <View style={styles.spikeBody}>
      <View style={styles.spikeTop} />
      <View style={styles.spikeBase} />
    </View>
  );
}

function WallBody() {
  return (
    <View style={styles.wallBody}>
      <View style={styles.wallSlot} />
    </View>
  );
}

export function ObstacleView({ obstacle }: ObstacleViewProps) {
  const appearAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(appearAnim, {
      toValue: 1,
      duration: 120,
      useNativeDriver: true,
    }).start();
  }, [appearAnim]);

  const centerX = LANE_CENTERS[obstacle.lane];

  return (
    <Animated.View
      style={[
        styles.container,
        {
          left: centerX - OBSTACLE_WIDTH / 2,
          top: obstacle.y,
          opacity: appearAnim,
          transform: [{ scale: appearAnim }],
        },
      ]}
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      {obstacle.shape === "block" && <BlockBody />}
      {obstacle.shape === "spike" && <SpikeBody />}
      {obstacle.shape === "wall" && <WallBody />}
      {/* Glow */}
      <View style={styles.glow} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    width: OBSTACLE_WIDTH,
    height: OBSTACLE_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  glow: {
    position: "absolute",
    width: OBSTACLE_WIDTH + 12,
    height: OBSTACLE_HEIGHT + 12,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.obstacleGlow,
    opacity: 0.18,
    zIndex: -1,
  },
  blockBody: {
    width: OBSTACLE_WIDTH - 4,
    height: OBSTACLE_HEIGHT - 4,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.colors.obstacle,
    alignItems: "center",
    justifyContent: "space-evenly",
    shadowColor: tokens.colors.obstacle,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  blockStripe: {
    width: "65%",
    height: 3,
    borderRadius: 2,
    backgroundColor: tokens.colors.background,
    opacity: 0.5,
  },
  spikeBody: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: OBSTACLE_HEIGHT - 4,
  },
  spikeTop: {
    width: 0,
    height: 0,
    borderLeftWidth: 18,
    borderRightWidth: 18,
    borderBottomWidth: 30,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderBottomColor: tokens.colors.obstacle,
    shadowColor: tokens.colors.obstacle,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  spikeBase: {
    width: OBSTACLE_WIDTH - 8,
    height: 14,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.colors.obstacle,
  },
  wallBody: {
    width: OBSTACLE_WIDTH - 4,
    height: OBSTACLE_HEIGHT - 4,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.colors.obstacle,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: tokens.colors.obstacle,
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  wallSlot: {
    width: "30%",
    height: "55%",
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.colors.background,
    opacity: 0.6,
  },
});
