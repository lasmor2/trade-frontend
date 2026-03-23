/**
 * User Types
 */
export interface User {
  id: number;
  telegramId: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  photoUrl?: string;
}

export interface UserStatistics {
  id: number;
  userId: number;
  totalDuels: number;
  wins: number;
  losses: number;
  draws: number;
  totalChallenges: number;
  correctTrades: number;
  totalScore: number;
  winRate: number;
  ranking: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile {
  user: User;
  statistics: UserStatistics;
}

/**
 * Authentication Types
 */
export interface AuthResponse {
  success: boolean;
  user: User;
}

export interface LoginPayload {
  initData: string;
}

/**
 * Challenge Types
 */
export interface DailyChallenge {
  id: number;
  date: string;
  description: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  reward: number;
}

export interface ChallengeSubmission {
  userId: number;
  answer: "LONG" | "SHORT";
}

export interface ChallengeFeedback {
  correct: boolean;
  answer: "LONG" | "SHORT";
  explanation: string;
}

export interface ChallengeSubmissionResponse {
  success: boolean;
  feedback: ChallengeFeedback;
  pointsEarned: number;
}

/**
 * Duel Types
 */
export interface DuelPosition {
  position: "LONG" | "SHORT";
  reward: number;
}

export interface DuelExecutionPayload {
  player1Id: number;
  player2Id: number;
  player1Position: "LONG" | "SHORT";
  player2Position: "LONG" | "SHORT";
}

export interface DuelResult {
  id: number;
  marketResult: "UP" | "DOWN";
  winner: "PLAYER1" | "PLAYER2" | "DRAW";
  player1: DuelPosition;
  player2: DuelPosition;
  explanation: string;
}

export interface DuelResultResponse {
  duel: DuelResult;
}

export interface DuelInitiatePayload {
  player1Id: number;
  position: "LONG" | "SHORT";
}

/**
 * Leaderboard Types
 */
export interface LeaderboardEntry {
  id?: number;
  userId: number;
  username: string;
  photoUrl?: string;
  totalScore: number;
  wins: number;
  losses?: number;
  winRate: number;
  rank: number;
}

export interface LeaderboardResponse {
  leaderboard: LeaderboardEntry[];
}

export interface UserRankResponse {
  user: LeaderboardEntry;
  rank: number;
}

/**
 * API Response Types
 */
export interface ApiError {
  error: string;
}

export interface ApiResponse<T> {
  success?: boolean;
  data?: T;
  error?: string;
}

/**
 * Component Props Types
 */
export interface TabProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface ButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "success" | "danger";
  size?: "sm" | "md" | "lg";
}
