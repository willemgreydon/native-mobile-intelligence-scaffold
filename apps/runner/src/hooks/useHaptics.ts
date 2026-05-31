import * as Haptics from "expo-haptics";
import { useCallback } from "react";

export function useHaptics() {
  const dodge = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => null);
  }, []);

  const hit = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => null);
  }, []);

  const death = useCallback(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => null);
  }, []);

  const tap = useCallback(() => {
    Haptics.selectionAsync().catch(() => null);
  }, []);

  const combo = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => null);
  }, []);

  return { dodge, hit, death, tap, combo };
}
