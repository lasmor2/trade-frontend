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

interface DuelTabProps {
  selectedPosition: "LONG" | "SHORT" | null;
  loading?: boolean;
  duelResult?: {
    winner: "PLAYER1" | "PLAYER2" | "DRAW";
    marketResult: "UP" | "DOWN";
    explanation: string;
    player1Reward: number;
  };
  onPositionSelect?: (position: "LONG" | "SHORT") => void;
  onExecuteDuel?: () => void;
  onReset?: () => void;
  error?: string | null;
}

export function DuelTab({
  selectedPosition,
  loading = false,
  duelResult,
  onPositionSelect,
  onExecuteDuel,
  onReset,
  error,
}: DuelTabProps) {
  return (
    <div className="space-y-4">
      {error && <Alert type="error">{error}</Alert>}

      {!duelResult ? (
        <Card>
          <CardHeader>
            <h3 className="text-lg font-bold">Challenge a Friend</h3>
            <p className="text-gray-600 text-sm mt-1">
              Select your position for this duel
            </p>
          </CardHeader>

          <CardBody className="space-y-4">
            <div className="space-y-3">
              <button
                onClick={() => onPositionSelect?.("LONG")}
                className={`w-full p-4 rounded-lg border-2 transition-all ${
                  selectedPosition === "LONG"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-300 bg-white hover:border-green-400"
                }`}
              >
                <div className="text-xl mb-1">📈</div>
                <div className="font-semibold text-green-700">GO LONG</div>
                <small className="text-gray-600">Predict market goes UP</small>
              </button>

              <button
                onClick={() => onPositionSelect?.("SHORT")}
                className={`w-full p-4 rounded-lg border-2 transition-all ${
                  selectedPosition === "SHORT"
                    ? "border-red-600 bg-red-50"
                    : "border-gray-300 bg-white hover:border-red-400"
                }`}
              >
                <div className="text-xl mb-1">📉</div>
                <div className="font-semibold text-red-700">GO SHORT</div>
                <small className="text-gray-600">
                  Predict market goes DOWN
                </small>
              </button>
            </div>

            <Button
              onClick={onExecuteDuel}
              size="lg"
              variant="success"
              disabled={!selectedPosition || loading}
              className="w-full"
            >
              {loading ? "Executing..." : "Execute Duel"}
            </Button>
          </CardBody>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <h3 className="text-lg font-bold text-center">Duel Result</h3>
          </CardHeader>

          <CardBody className="space-y-4 text-center">
            <div className="text-4xl">
              {duelResult.winner === "PLAYER1"
                ? "🎉"
                : duelResult.winner === "DRAW"
                  ? "⚖️"
                  : "😢"}
            </div>

            <div>
              <h4 className="text-2xl font-bold text-blue-600 mb-2">
                {duelResult.winner === "PLAYER1"
                  ? "You Win!"
                  : duelResult.winner === "DRAW"
                    ? "Draw!"
                    : "You Lose"}
              </h4>
              <p className="text-gray-600">{duelResult.explanation}</p>
            </div>

            <Alert type={duelResult.winner === "PLAYER1" ? "success" : "info"}>
              You earned{" "}
              <span className="font-bold">{duelResult.player1Reward}</span>{" "}
              points!
            </Alert>

            <Button
              onClick={onReset}
              size="lg"
              variant="secondary"
              className="w-full"
            >
              ← Back to Home
            </Button>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
