import React from "react";
import { DailyChallenge } from "@/types";
import {
  Card,
  CardBody,
  CardHeader,
  CardFooter,
} from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Spinner } from "@/components/common/Loader";
import { Alert } from "@/components/common/Alert";

interface ChallengeTabProps {
  challenge: DailyChallenge | null;
  loading?: boolean;
  submitted?: boolean;
  feedback?: {
    correct: boolean;
    explanation: string;
  };
  onSubmit?: (answer: "LONG" | "SHORT") => void;
  onReset?: () => void;
  error?: string | null;
}

export function ChallengeTab({
  challenge,
  loading = false,
  submitted = false,
  feedback,
  onSubmit,
  onReset,
  error,
}: ChallengeTabProps) {
  if (loading) {
    return (
      <Card>
        <CardBody className="flex justify-center py-8">
          <Spinner />
        </CardBody>
      </Card>
    );
  }

  if (!challenge) {
    return (
      <Card>
        <CardBody>
          <Alert type="error">Failed to load challenge</Alert>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {error && <Alert type="error">{error}</Alert>}

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold">Today's Challenge</h3>
            <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
              +{challenge.reward} Points
            </span>
          </div>
        </CardHeader>

        <CardBody className="space-y-4">
          <p className="text-gray-900 text-center text-lg font-medium">
            {challenge.description}
          </p>

          <div className="text-sm text-gray-600">
            Difficulty:{" "}
            <span className="font-semibold">{challenge.difficulty}</span>
          </div>

          {!submitted ? (
            <div className="space-y-3">
              <Button
                onClick={() => onSubmit?.("LONG")}
                variant="long"
                size="lg"
                disabled={loading}
              >
                📈 GO LONG
                <small className="block text-xs opacity-80">
                  Predict market goes UP
                </small>
              </Button>
              <Button
                onClick={() => onSubmit?.("SHORT")}
                variant="short"
                size="lg"
                disabled={loading}
              >
                📉 GO SHORT
                <small className="block text-xs opacity-80">
                  Predict market goes DOWN
                </small>
              </Button>
            </div>
          ) : (
            <>
              <Alert type={feedback?.correct ? "success" : "error"}>
                <div className="font-semibold mb-2">
                  {feedback?.correct ? "✅ Correct!" : "❌ Incorrect"}
                </div>
                <p className="text-sm">{feedback?.explanation}</p>
              </Alert>

              <Button
                onClick={onReset}
                variant="secondary"
                size="lg"
                className="w-full"
              >
                ← Back to Home
              </Button>
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
