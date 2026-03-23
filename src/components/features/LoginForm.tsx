"use client";

import React from "react";
import { AuthResponse, LoginPayload } from "@/types";
import { Button } from "@/components/common/Button";
import { Card, CardBody, CardHeader } from "@/components/common/Card";
import { Alert } from "@/components/common/Alert";
import { getTelegramInitData, isInTelegram } from "@/lib/utils";
import { authService } from "@/services/api";

interface LoginFormProps {
  onSuccess: (response: AuthResponse) => void;
  onError?: (error: string) => void;
  loading?: boolean;
}

export function LoginForm({
  onSuccess,
  onError,
  loading = false,
}: LoginFormProps) {
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleLogin = async () => {
    try {
      setError(null);
      setIsLoading(true);

      // In Telegram, use real initData
      if (isInTelegram()) {
        const initData = getTelegramInitData();
        if (!initData) {
          throw new Error("Unable to get Telegram data");
        }
        const response = await authService.login(initData);
        onSuccess(response);
      } else {
        // For local development testing - use mock data
        const mockInitData = `user=${encodeURIComponent(
          JSON.stringify({
            id: Math.floor(Math.random() * 1000000),
            first_name: "Test",
            last_name: "User",
            username: "testuser",
            photo_url: null,
          }),
        )}`;

        const response = await authService.login(mockInitData);
        onSuccess(response);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Login failed";
      setError(message);
      onError?.(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-600 to-blue-700 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="border-0">
          <div className="text-center">
            <div className="text-5xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-gray-900">
              Trading Challenge
            </h2>
            <p className="text-gray-600 mt-2">
              Master your duel strategy and climb the leaderboard
            </p>
          </div>
        </CardHeader>

        <CardBody className="space-y-4">
          {error && <Alert type="error">{error}</Alert>}

          {!isInTelegram() && (
            <Alert type="info">
              💡 Testing locally? Click below to test with mock data. For
              production, open from Telegram.
            </Alert>
          )}

          <p className="text-sm text-gray-600 text-center">
            Complete daily trading challenges and compete in 1v1 duels to earn
            points and reach the top!
          </p>

          <Button
            onClick={handleLogin}
            disabled={loading || isLoading}
            size="lg"
            variant="primary"
          >
            {isLoading ? "Logging in..." : "Login with Telegram"}
          </Button>

          <p className="text-xs text-gray-500 text-center">
            This app requires Telegram. Please open from Telegram.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
