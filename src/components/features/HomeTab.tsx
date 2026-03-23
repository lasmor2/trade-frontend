import React from "react";
import {
  Card,
  CardBody,
  CardHeader,
  CardFooter,
} from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Spinner } from "@/components/common/Loader";
import { Alert } from "@/components/common/Alert";

interface StatProps {
  label: string;
  value: string | number;
  icon?: string;
}

function StatItem({ label, value, icon }: StatProps) {
  return (
    <div className="text-center">
      {icon && <div className="text-2xl mb-1">{icon}</div>}
      <div className="text-gray-600 text-sm">{label}</div>
      <div className="text-2xl font-bold text-blue-600">{value}</div>
    </div>
  );
}

interface HomeTabProps {
  stats: {
    totalDuels: number;
    winRate: number;
    totalScore: number;
  };
  loading?: boolean;
  onChallengeClick?: () => void;
  onDuelClick?: () => void;
}

export function HomeTab({
  stats,
  loading = false,
  onChallengeClick,
  onDuelClick,
}: HomeTabProps) {
  return (
    <div className="space-y-4">
      {/* Welcome Card */}
      <Card>
        <CardBody>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome Back! 👋
          </h2>
          <p className="text-gray-600">
            Complete daily challenges and challenge friends to duels
          </p>
        </CardBody>
      </Card>

      {/* Stats Grid */}
      <Card>
        <CardBody className="grid grid-cols-3 gap-4">
          <StatItem label="Total Duels" value={stats.totalDuels} icon="⚔️" />
          <StatItem
            label="Win Rate"
            value={`${stats.winRate.toFixed(1)}%`}
            icon="📊"
          />
          <StatItem label="Score" value={stats.totalScore} icon="⭐" />
        </CardBody>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          onClick={onChallengeClick}
          size="lg"
          variant="primary"
          className="w-full"
        >
          📊 Try Daily Challenge
        </Button>
        <Button
          onClick={onDuelClick}
          size="lg"
          variant="success"
          className="w-full"
        >
          ⚔️ Start a Duel
        </Button>
      </div>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <h3 className="font-bold text-gray-900">How it works</h3>
        </CardHeader>
        <CardBody>
          <ol className="space-y-2 text-gray-600 text-sm">
            <li>✓ Complete daily market prediction challenges</li>
            <li>✓ Challenge friends to 1v1 PvP duels</li>
            <li>✓ Predict if the market will go UP or DOWN</li>
            <li>✓ Climb the global leaderboard</li>
          </ol>
        </CardBody>
      </Card>
    </div>
  );
}
