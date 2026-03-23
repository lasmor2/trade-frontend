import React from "react";
import { LeaderboardEntry } from "@/types";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Spinner, SkeletonLoader } from "@/components/common/Loader";
import { Alert } from "@/components/common/Alert";
import { formatNumber } from "@/lib/utils";

interface LeaderboardTabProps {
  leaderboard: LeaderboardEntry[];
  loading?: boolean;
  error?: string | null;
  userRank?: number;
}

const MEDAL_EMOJIS = ["🥇", "🥈", "🥉"];

export function LeaderboardTab({
  leaderboard,
  loading = false,
  error,
  userRank,
}: LeaderboardTabProps) {
  if (loading) {
    return (
      <Card>
        <CardBody>
          <SkeletonLoader count={5} />
        </CardBody>
      </Card>
    );
  }

  if (error) {
    return <Alert type="error">{error}</Alert>;
  }

  if (!leaderboard || leaderboard.length === 0) {
    return <Alert type="info">No leaderboard data available yet</Alert>;
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <ul className="space-y-3">
            {leaderboard.map((entry, index) => (
              <li
                key={entry.userId}
                className={`flex items-center gap-4 p-3 rounded-lg ${
                  userRank === entry.rank
                    ? "bg-blue-50 border-2 border-blue-300"
                    : ""
                }`}
              >
                <div className="w-10 flex items-center justify-center font-bold">
                  {index < 3 ? (
                    <span className="text-xl">{MEDAL_EMOJIS[index]}</span>
                  ) : (
                    <span className="text-gray-600">#{index + 1}</span>
                  )}
                </div>

                <div className="flex-1">
                  <div className="font-semibold text-gray-900">
                    {entry.username || "Anonymous"}
                  </div>
                  <div className="text-sm text-gray-600">
                    Win Rate: {entry.winRate.toFixed(1)}%
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-blue-600">
                    {formatNumber(entry.totalScore)}
                  </div>
                  <div className="text-xs text-gray-600">{entry.wins} wins</div>
                </div>
              </li>
            ))}
          </ul>
        </CardHeader>
      </Card>
    </div>
  );
}
