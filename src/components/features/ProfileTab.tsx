import React from "react";
import { User, UserStatistics } from "@/types";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { getInitials, formatNumber, formatPercentage } from "@/lib/utils";

interface ProfileTabProps {
  user?: User;
  stats?: UserStatistics;
  rank?: number;
}

function StatBlock({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) {
  return (
    <div className="text-center">
      <div className="text-gray-600 text-sm mb-1">{label}</div>
      <div className="text-2xl font-bold text-blue-600">{value}</div>
    </div>
  );
}

export function ProfileTab({ user, stats, rank }: ProfileTabProps) {
  const initials = getInitials(user?.firstName, user?.lastName);

  return (
    <div className="space-y-4">
      {/* Profile Header */}
      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <CardBody>
          <div className="flex items-center gap-4">
            {user?.photoUrl ? (
              <img
                src={user.photoUrl}
                alt={user.firstName}
                className="w-16 h-16 rounded-full border-4 border-white"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-blue-400 flex items-center justify-center text-2xl font-bold border-4 border-white">
                {initials}
              </div>
            )}
            <div>
              <h3 className="text-2xl font-bold">
                {user?.firstName} {user?.lastName}
              </h3>
              <p className="text-blue-100">@{user?.username || "user"}</p>
              {rank && (
                <div className="text-sm font-semibold mt-1">Rank: #{rank}</div>
              )}
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Stats Grid */}
      {stats && (
        <>
          <Card>
            <CardHeader>
              <h4 className="font-bold text-gray-900">Statistics</h4>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-2 gap-4">
                <StatBlock
                  label="Total Score"
                  value={formatNumber(stats.totalScore)}
                />
                <StatBlock label="Total Duels" value={stats.totalDuels} />
                <StatBlock label="Wins" value={stats.wins} />
                <StatBlock
                  label="Win Rate"
                  value={formatPercentage(stats.winRate)}
                />
                <StatBlock label="Challenges" value={stats.totalChallenges} />
                <StatBlock label="Correct Trades" value={stats.correctTrades} />
              </div>
            </CardBody>
          </Card>

          {/* Achievement Card */}
          <Card>
            <CardHeader>
              <h4 className="font-bold text-gray-900">Record</h4>
            </CardHeader>
            <CardBody className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                <span className="text-green-700 font-semibold">Wins</span>
                <span className="text-green-700 font-bold text-lg">
                  {stats.wins}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                <span className="text-red-700 font-semibold">Losses</span>
                <span className="text-red-700 font-bold text-lg">
                  {stats.losses}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 bg-yellow-50 rounded">
                <span className="text-yellow-700 font-semibold">Draws</span>
                <span className="text-yellow-700 font-bold text-lg">
                  {stats.draws}
                </span>
              </div>
            </CardBody>
          </Card>
        </>
      )}
    </div>
  );
}
