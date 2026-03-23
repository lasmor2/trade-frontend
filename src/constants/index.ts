// API Configuration
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/telegram",
  },
  USER: {
    PROFILE: (userId: number) => `/api/user/${userId}`,
    STATS: (userId: number) => `/api/user/${userId}/stats`,
  },
  CHALLENGE: {
    TODAY: "/api/challenge/today",
    SUBMIT: (challengeId: number) => `/api/challenge/${challengeId}/submit`,
  },
  DUEL: {
    EXECUTE: "/api/duel/execute",
    INITIATE: "/api/duel/initiate",
  },
  LEADERBOARD: {
    TOP: "/api/leaderboard",
    RANK: (userId: number) => `/api/leaderboard/rank/${userId}`,
  },
};

// Game Constants
export const POSITIONS = {
  LONG: "LONG",
  SHORT: "SHORT",
} as const;

export const MARKET_DIRECTIONS = {
  UP: "UP",
  DOWN: "DOWN",
} as const;

export const DIFFICULTY_LEVELS = {
  EASY: "EASY",
  MEDIUM: "MEDIUM",
  HARD: "HARD",
} as const;

export const REWARDS = {
  DUEL_WIN: 10,
  DUEL_DRAW: 5,
  DUEL_LOSS: 0,
  CHALLENGE_CORRECT: 10,
  CHALLENGE_INCORRECT: 0,
} as const;

// UI Constants
export const TABS = {
  HOME: "home",
  CHALLENGE: "challenge",
  DUEL: "duel",
  LEADERBOARD: "leaderboard",
  PROFILE: "profile",
} as const;

export const TAB_TITLES = {
  [TABS.HOME]: "🏠 Home",
  [TABS.CHALLENGE]: "📊 Challenge",
  [TABS.DUEL]: "⚔️ Duel",
  [TABS.LEADERBOARD]: "🏆 Top 10",
  [TABS.PROFILE]: "👤 Profile",
} as const;

// Messages
export const MESSAGES = {
  LOADING: "Loading...",
  ERROR: "An error occurred. Please try again.",
  SUCCESS: "Success!",
  LOGIN_REQUIRED: "Please login to continue",
  INVALID_POSITION: "Position must be LONG or SHORT",
  SELECT_BOTH_PLAYERS: "Please select both players",
  SELECT_POSITION: "Please select a position",
};

// Storage Keys
export const STORAGE_KEYS = {
  USER: "trading_user",
  AUTO_LOGIN: "auto_login",
} as const;

// Local Storage
export const LS_DELAYS = {
  SHORT: 500,
  MEDIUM: 1000,
  LONG: 2000,
} as const;
