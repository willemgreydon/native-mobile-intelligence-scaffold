import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { SCREEN_WIDTH, SCREEN_HEIGHT, GROUND_Y, LANE_COUNT, LANE_WIDTH } from "@/game/constants";
import { tokens } from "@/theme/tokens";

interface GroundProps {
  speed: number;
}

const STRIPE_HEIGHT = SCREEN_HEIGHT - GROUND_Y;
const LINE_COUNT = 12;

export function Ground({ speed }: GroundProps) {
  const scrollAnim = useRef(new Animated.Value(0)).current;
  const animRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const lineSpacing = SCREEN_HEIGHT / LINE_COUNT;

    animRef.current = Animated.loop(
      Animated.timing(scrollAnim, {
        toValue: lineSpacing,
        duration: (lineSpacing / speed) * 16,
        useNativeDriver: true,
      }),
    );
    animRef.current.start();

    return () => {
      animRef.current?.stop();
    };
  }, [speed, scrollAnim]);

  // Perspective lines converging from horizon
  const lines = Array.from({ length: LINE_COUNT }, (_, i) => i);

  return (
    <View style={styles.container} accessible={false} importantForAccessibility="no-hide-descendants">
      {/* Ground plane */}
      <View style={styles.ground} />

      {/* Horizon line */}
      <View style={[styles.horizonLine, { top: GROUND_Y }]} />

      {/* Lane dividers */}
      {Array.from({ length: LANE_COUNT - 1 }, (_, i) => (
        <View
          key={`lane-${i}`}
          style={[
            styles.laneDivider,
            { left: LANE_WIDTH * (i + 1) },
          ]}
        />
      ))}

      {/* Scrolling depth lines */}
      <Animated.View
        style={[styles.depthLines, { transform: [{ translateY: scrollAnim }] }]}
      >
        {lines.map((i) => {
          const y = GROUND_Y + (i * SCREEN_HEIGHT) / LINE_COUNT;
          const progress = (y - GROUND_Y) / STRIPE_HEIGHT;
          const opacity = 0.06 + progress * 0.12;
          return (
            <View
              key={i}
              style={[styles.depthLine, { top: y - GROUND_Y, opacity }]}
            />
          );
        })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  ground: {
    position: "absolute",
    top: GROUND_Y,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: tokens.colors.ground,
  },
  horizonLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: tokens.colors.accent,
    opacity: 0.4,
  },
  laneDivider: {
    position: "absolute",
    top: GROUND_Y,
    bottom: 0,
    width: 1,
    backgroundColor: tokens.colors.groundLine,
    opacity: 0.6,
  },
  depthLines: {
    position: "absolute",
    top: GROUND_Y,
    left: 0,
    right: 0,
    height: STRIPE_HEIGHT + SCREEN_HEIGHT / LINE_COUNT,
  },
  depthLine: {
    position: "absolute",
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: tokens.colors.accent,
  },
});
