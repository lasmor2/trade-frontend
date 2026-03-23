import { API_BASE_URL, API_ENDPOINTS } from "@/constants";
import {
  AuthResponse,
  LoginPayload,
  UserProfile,
  DailyChallenge,
  ChallengeSubmission,
  ChallengeSubmissionResponse,
  DuelExecutionPayload,
  DuelResultResponse,
  DuelInitiatePayload,
  LeaderboardResponse,
  UserRankResponse,
} from "@/types";

/**
 * Generic fetch wrapper
 */
async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: response.statusText,
      }));
      throw new Error(error.error || "API request failed");
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
}

/**
 * Authentication Service
 */
export const authService = {
  login: async (initData: string): Promise<AuthResponse> => {
    return apiFetch<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, {
      method: "POST",
      body: JSON.stringify({ initData }),
    });
  },
};

/**
 * User Service
 */
export const userService = {
  getProfile: async (userId: number): Promise<UserProfile> => {
    return apiFetch<UserProfile>(API_ENDPOINTS.USER.PROFILE(userId));
  },

  getStats: async (userId: number) => {
    return apiFetch(API_ENDPOINTS.USER.STATS(userId));
  },
};

/**
 * Challenge Service
 */
export const challengeService = {
  getTodayChallenge: async (): Promise<DailyChallenge> => {
    return apiFetch<DailyChallenge>(API_ENDPOINTS.CHALLENGE.TODAY);
  },

  submitAnswer: async (
    challengeId: number,
    submission: ChallengeSubmission,
  ): Promise<ChallengeSubmissionResponse> => {
    return apiFetch<ChallengeSubmissionResponse>(
      API_ENDPOINTS.CHALLENGE.SUBMIT(challengeId),
      {
        method: "POST",
        body: JSON.stringify(submission),
      },
    );
  },
};

/**
 * Duel Service
 */
export const duelService = {
  executeDuel: async (
    payload: DuelExecutionPayload,
  ): Promise<DuelResultResponse> => {
    return apiFetch<DuelResultResponse>(API_ENDPOINTS.DUEL.EXECUTE, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  initiateDuel: async (payload: DuelInitiatePayload) => {
    return apiFetch(API_ENDPOINTS.DUEL.INITIATE, {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};

/**
 * Leaderboard Service
 */
export const leaderboardService = {
  getTopLeaderboard: async (limit = 10): Promise<LeaderboardResponse> => {
    return apiFetch<LeaderboardResponse>(
      `${API_ENDPOINTS.LEADERBOARD.TOP}?limit=${limit}`,
    );
  },

  getUserRank: async (userId: number): Promise<UserRankResponse> => {
    return apiFetch<UserRankResponse>(API_ENDPOINTS.LEADERBOARD.RANK(userId));
  },
};
