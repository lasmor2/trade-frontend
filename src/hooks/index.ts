import { useState, useCallback, useEffect } from "react";
import { User, UserStatistics, DailyChallenge } from "@/types";
import {
  userService,
  challengeService,
  leaderboardService,
} from "@/services/api";
import { STORAGE_KEYS } from "@/constants";

/**
 * Hook for managing user state
 */
export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<UserStatistics | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUserProfile = useCallback(async (userId: number) => {
    try {
      setLoading(true);
      setError(null);

      const profile = await userService.getProfile(userId);
      setUser(profile.user);
      setStats(profile.statistics);

      // Save to localStorage
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(profile.user));
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load profile";
      setError(message);
      console.error("Error loading profile:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStoredUser = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER);
      if (stored) {
        const user = JSON.parse(stored);
        setUser(user);
        return user;
      }
    } catch (err) {
      console.error("Error loading stored user:", err);
    }
    return null;
  }, []);

  return {
    user,
    stats,
    loading,
    error,
    loadUserProfile,
    loadStoredUser,
    setUser,
    setStats,
  };
}

/**
 * Hook for managing challenge state
 */
export function useChallenge() {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const loadTodayChallenge = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const challenge = await challengeService.getTodayChallenge();
      setChallenge(challenge);
      setSubmitted(false);
      setFeedback(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load challenge";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const submitAnswer = useCallback(
    async (userId: number, answer: "LONG" | "SHORT") => {
      if (!challenge) return;

      try {
        setLoading(true);
        setError(null);

        const response = await challengeService.submitAnswer(challenge.id, {
          userId,
          answer,
        });

        setFeedback(response.feedback);
        setSubmitted(true);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to submit answer";
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [challenge],
  );

  return {
    challenge,
    loading,
    submitted,
    feedback,
    error,
    loadTodayChallenge,
    submitAnswer,
  };
}

/**
 * Hook for managing leaderboard
 */
export function useLeaderboard(userId?: number) {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [userRank, setUserRank] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTopLeaderboard = useCallback(async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const response = await leaderboardService.getTopLeaderboard(limit);
      setLeaderboard(response.leaderboard);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load leaderboard";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadUserRank = useCallback(async (id: number) => {
    try {
      setLoading(true);
      setError(null);
      const response = await leaderboardService.getUserRank(id);
      setUserRank(response);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load rank";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTopLeaderboard();
    if (userId) {
      loadUserRank(userId);
    }
  }, [userId, loadTopLeaderboard, loadUserRank]);

  return {
    leaderboard,
    userRank,
    loading,
    error,
    loadTopLeaderboard,
    loadUserRank,
  };
}

/**
 * Hook for managing tab state
 */
export function useTab(initialTab = "home") {
  const [activeTab, setActiveTab] = useState(initialTab);

  return {
    activeTab,
    setActiveTab,
  };
}

/**
 * Hook for loading state
 */
export function useLoading() {
  const [isLoading, setIsLoading] = useState(false);

  const withLoading = useCallback(
    async <T>(fn: () => Promise<T>): Promise<T | null> => {
      try {
        setIsLoading(true);
        return await fn();
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  return { isLoading, withLoading, setIsLoading };
}
