import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useGameLoop } from "@/hooks/useGameLoop";
import { useSwipeGesture } from "@/hooks/useSwipeGesture";
import { Player } from "@/components/Player";
import { ObstacleView } from "@/components/ObstacleView";
import { Ground } from "@/components/Ground";
import { HUD } from "@/components/HUD";
import { StartScreen } from "@/components/StartScreen";
import { CountdownOverlay } from "@/components/CountdownOverlay";
import { DeathScreen } from "@/components/DeathScreen";
import { PauseOverlay } from "@/components/PauseOverlay";
import { tokens } from "@/theme/tokens";

export function GameScreen() {
  const insets = useSafeAreaInsets();
  const { state, handleStartGame, handleSwipe, handlePause, handleRestart } = useGameLoop();

  const isHit = state.lives < 3 && state.phase === "playing";

  const swipe = useSwipeGesture({
    onSwipeLeft: () => handleSwipe("left"),
    onSwipeRight: () => handleSwipe("right"),
    onTap: state.phase === "playing" ? handlePause : undefined,
  });

  const isNewHighscore = useMemo(
    () => state.phase === "dead" && state.score > 0 && Math.floor(state.score) >= state.highscore,
    [state.phase, state.score, state.highscore],
  );

  return (
    <View
      style={styles.root}
      onTouchStart={state.phase === "playing" || state.phase === "paused" ? swipe.onTouchStart : undefined}
      onTouchEnd={state.phase === "playing" ? swipe.onTouchEnd : undefined}
      accessibilityLabel="Game canvas"
      accessibilityRole="none"
    >
      {/* World */}
      <Ground speed={state.speed} />

      {/* Obstacles */}
      {state.obstacles.map((obs) => (
        <ObstacleView key={obs.id} obstacle={obs} />
      ))}

      {/* Player */}
      {state.phase !== "idle" && (
        <Player lane={state.playerLane} isHit={isHit} />
      )}

      {/* HUD — visible during play and pause */}
      {(state.phase === "playing" || state.phase === "paused") && (
        <HUD
          score={state.score}
          highscore={state.highscore}
          lives={state.lives}
          combo={state.combo}
          dodgeStreak={state.dodgeStreak}
        />
      )}

      {/* Pause button — top-left during play */}
      {state.phase === "playing" && (
        <Pressable
          style={[styles.pauseBtn, { top: insets.top + tokens.spacing.xs }]}
          onPress={handlePause}
          accessibilityRole="button"
          accessibilityLabel="Pause game"
          hitSlop={12}
        />
      )}

      {/* Overlays */}
      {state.phase === "idle" && (
        <StartScreen highscore={state.highscore} onStart={handleStartGame} />
      )}
      {state.phase === "countdown" && <CountdownOverlay />}
      {state.phase === "paused" && <PauseOverlay onResume={handlePause} />}
      {state.phase === "dead" && (
        <DeathScreen
          score={state.score}
          highscore={state.highscore}
          isNewHighscore={isNewHighscore}
          onRestart={handleRestart}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.colors.background,
    overflow: "hidden",
  },
  pauseBtn: {
    position: "absolute",
    left: tokens.spacing.md,
    width: 44,
    height: 44,
  },
});
