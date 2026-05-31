import { useCallback, useEffect, useRef, useState } from "react";
import { makeInitialState, tick, beginPlaying, swipeLane, pauseGame, resumeGame, startGame } from "@/game/engine";
import { saveHighscore, loadHighscore } from "@/store/highscore";
import { useHaptics } from "./useHaptics";
import type { GameState, Lane } from "@/game/types";

export function useGameLoop() {
  const [state, setState] = useState<GameState>(() => makeInitialState(0));
  const haptics = useHaptics();

  const rafRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const lastSpawnRef = useRef(0);
  const countdownRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep stateRef in sync with React state
  stateRef.current = state;

  const stopLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    lastFrameRef.current = null;
  }, []);

  const runLoop = useCallback(() => {
    const now = performance.now();
    const last = lastFrameRef.current ?? now;
    const dt = now - last;
    lastFrameRef.current = now;
    elapsedRef.current += dt;

    const { result, nextSpawnMs } = tick(stateRef.current, elapsedRef.current, lastSpawnRef.current);
    lastSpawnRef.current = nextSpawnMs;

    if (result.shouldHapticDodge) haptics.dodge();
    if (result.shouldHapticHit) haptics.hit();

    if (result.state.phase === "dead") {
      haptics.death();
      saveHighscore(Math.floor(result.state.highscore)).catch(() => null);
      setState(result.state);
      stopLoop();
      return;
    }

    setState(result.state);
    rafRef.current = requestAnimationFrame(runLoop);
  }, [haptics, stopLoop]);

  const startLoop = useCallback(() => {
    stopLoop();
    elapsedRef.current = 0;
    lastSpawnRef.current = 0;
    rafRef.current = requestAnimationFrame(runLoop);
  }, [runLoop, stopLoop]);

  const handleStartGame = useCallback(async () => {
    haptics.tap();
    const hs = await loadHighscore();
    const fresh = makeInitialState(hs);
    const counting = startGame(fresh);
    setState(counting);
    stateRef.current = counting;

    // 3-second countdown then begin
    countdownRef.current = setTimeout(() => {
      const playing = beginPlaying(stateRef.current);
      setState(playing);
      stateRef.current = playing;
      startLoop();
    }, 3000);
  }, [haptics, startLoop]);

  const handleSwipe = useCallback(
    (direction: "left" | "right") => {
      setState((prev) => {
        const next = swipeLane(prev, direction);
        stateRef.current = next;
        return next;
      });
      haptics.tap();
    },
    [haptics],
  );

  const handleLaneTap = useCallback(
    (lane: Lane) => {
      setState((prev) => {
        if (prev.phase !== "playing") return prev;
        if (prev.playerLane === lane) return prev;
        const next = { ...prev, playerLane: lane };
        stateRef.current = next;
        return next;
      });
      haptics.tap();
    },
    [haptics],
  );

  const handlePause = useCallback(() => {
    if (stateRef.current.phase === "playing") {
      stopLoop();
      setState((prev) => {
        const next = pauseGame(prev);
        stateRef.current = next;
        return next;
      });
    } else if (stateRef.current.phase === "paused") {
      setState((prev) => {
        const next = resumeGame(prev);
        stateRef.current = next;
        return next;
      });
      startLoop();
    }
  }, [startLoop, stopLoop]);

  const handleRestart = useCallback(async () => {
    stopLoop();
    if (countdownRef.current) clearTimeout(countdownRef.current);
    haptics.tap();
    await handleStartGame();
  }, [handleStartGame, haptics, stopLoop]);

  useEffect(() => {
    return () => {
      stopLoop();
      if (countdownRef.current) clearTimeout(countdownRef.current);
    };
  }, [stopLoop]);

  return {
    state,
    handleStartGame,
    handleSwipe,
    handleLaneTap,
    handlePause,
    handleRestart,
  };
}
