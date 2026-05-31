import React, { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { tokens } from "@/theme/tokens";

export function CountdownOverlay() {
  const [count, setCount] = useState(3);
  const scaleAnim = useRef(new Animated.Value(0.4)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = () => {
      scaleAnim.setValue(0.4);
      opacityAnim.setValue(0);
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 8, stiffness: 200 }),
        Animated.timing(opacityAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]).start();
    };

    animate();

    const interval = setInterval(() => {
      setCount((c) => {
        const next = c - 1;
        if (next > 0) animate();
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [scaleAnim, opacityAnim]);

  if (count <= 0) return null;

  return (
    <View style={styles.overlay} accessible accessibilityLabel={`Starting in ${count}`} accessibilityLiveRegion="assertive">
      <Animated.Text
        style={[
          styles.count,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          },
        ]}
        accessibilityElementsHidden
      >
        {count}
      </Animated.Text>
      <Text style={styles.label} accessibilityElementsHidden>GET READY</Text>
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
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: tokens.colors.overlayLight,
    zIndex: 20,
  },
  count: {
    fontSize: 120,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.foreground,
    lineHeight: 130,
    letterSpacing: -6,
    textShadowColor: tokens.colors.accent,
    textShadowRadius: 40,
    textShadowOffset: { width: 0, height: 0 },
  },
  label: {
    fontSize: tokens.fontSize.sm,
    fontWeight: tokens.fontWeight.black,
    color: tokens.colors.mutedAlt,
    letterSpacing: 4,
    marginTop: tokens.spacing.sm,
  },
});
