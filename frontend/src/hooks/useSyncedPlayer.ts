"use client";

import { useRef, useCallback, useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { type Formula } from "@/lib/formulas";

/**
 * Custom hook for syncing video playback with math challenges.
 * Monitors video timestamps and triggers challenges at configured points.
 */
export function useSyncedPlayer(formula: Formula | null) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const {
    videoSync,
    setVideoSync,
    pauseForChallenge,
    resumeAfterChallenge,
    addXP,
    completeFormula,
    updateProgress,
  } = useAppStore();

  const triggeredTimestamps = useRef<Set<number>>(new Set());

  // Monitor video time and trigger challenges
  const startMonitoring = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const video = videoRef.current;
      if (!video || !formula) return;

      const currentTime = Math.floor(video.currentTime);
      setVideoSync({ currentTime });

      // Check if we've hit a challenge timestamp
      for (const ts of formula.timestamps) {
        if (
          currentTime === ts.time &&
          !triggeredTimestamps.current.has(ts.time)
        ) {
          triggeredTimestamps.current.add(ts.time);
          video.pause();
          pauseForChallenge(formula.id);
          break;
        }
      }
    }, 500);
  }, [formula, setVideoSync, pauseForChallenge]);

  // Play/Pause controls
  const play = useCallback(() => {
    videoRef.current?.play();
    setVideoSync({ isPlaying: true });
    startMonitoring();
  }, [setVideoSync, startMonitoring]);

  const pause = useCallback(() => {
    videoRef.current?.pause();
    setVideoSync({ isPlaying: false });
  }, [setVideoSync]);

  const togglePlay = useCallback(() => {
    if (videoSync.challengeActive) return; // Can't toggle during challenge
    if (videoSync.isPlaying) {
      pause();
    } else {
      play();
    }
  }, [videoSync.isPlaying, videoSync.challengeActive, play, pause]);

  const seek = useCallback(
    (time: number) => {
      if (videoRef.current) {
        videoRef.current.currentTime = time;
        setVideoSync({ currentTime: time });
      }
    },
    [setVideoSync]
  );

  // Handle challenge completion
  const onChallengeComplete = useCallback(
    (correct: boolean) => {
      if (!formula) return;

      if (correct) {
        addXP(formula.xpReward);
        completeFormula(formula.id);
        updateProgress(formula.id, {
          completedAt: new Date().toISOString(),
          bestScore: 100,
        });
      }

      updateProgress(formula.id, {
        attempts: (useAppStore.getState().progress[formula.id]?.attempts || 0) + 1,
      });

      resumeAfterChallenge();
      // Resume video after short delay
      setTimeout(() => {
        play();
      }, 500);
    },
    [formula, addXP, completeFormula, updateProgress, resumeAfterChallenge, play]
  );

  // Cleanup
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Reset when formula changes
  useEffect(() => {
    triggeredTimestamps.current.clear();
    setVideoSync({
      isPlaying: false,
      currentTime: 0,
      challengeActive: false,
      activeFormulaId: null,
    });
  }, [formula?.id, setVideoSync]);

  return {
    videoRef,
    videoSync,
    play,
    pause,
    togglePlay,
    seek,
    onChallengeComplete,
  };
}
