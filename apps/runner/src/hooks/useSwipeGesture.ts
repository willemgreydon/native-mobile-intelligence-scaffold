import { useCallback, useRef } from "react";
import { GestureResponderEvent } from "react-native";

interface SwipeHandlers {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onTap?: () => void;
}

const MIN_SWIPE_DISTANCE = 30;
const MAX_TAP_DISTANCE = 10;
const MAX_TAP_DURATION_MS = 200;

export function useSwipeGesture({ onSwipeLeft, onSwipeRight, onTap }: SwipeHandlers) {
  const startX = useRef(0);
  const startTime = useRef(0);

  const onTouchStart = useCallback((e: GestureResponderEvent) => {
    startX.current = e.nativeEvent.pageX;
    startTime.current = Date.now();
  }, []);

  const onTouchEnd = useCallback(
    (e: GestureResponderEvent) => {
      const dx = e.nativeEvent.pageX - startX.current;
      const dt = Date.now() - startTime.current;
      const absDx = Math.abs(dx);

      if (absDx < MAX_TAP_DISTANCE && dt < MAX_TAP_DURATION_MS) {
        onTap?.();
        return;
      }

      if (absDx >= MIN_SWIPE_DISTANCE) {
        if (dx < 0) {
          onSwipeLeft();
        } else {
          onSwipeRight();
        }
      }
    },
    [onSwipeLeft, onSwipeRight, onTap],
  );

  return { onTouchStart, onTouchEnd };
}
