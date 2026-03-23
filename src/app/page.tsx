"use client";

import React, { useEffect, useState } from "react";
import { User, AuthResponse } from "@/types";
import { Header } from "@/components/layout/Header";
import { Tabs } from "@/components/common/Tabs";
import { LoginForm } from "@/components/features/LoginForm";
import { HomeTab } from "@/components/features/HomeTab";
import { ChallengeTab } from "@/components/features/ChallengeTab";
import { DuelTab } from "@/components/features/DuelTab";
import { LeaderboardTab } from "@/components/features/LeaderboardTab";
import { ProfileTab } from "@/components/features/ProfileTab";
import { Spinner } from "@/components/common/Loader";
import { useUser, useChallenge, useLeaderboard, useTab } from "@/hooks";
import { TABS, TAB_TITLES, POSITIONS } from "@/constants";
import { initTelegramApp } from "@/lib/utils";
import { duelService } from "@/services/api";

export default function Home() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [selectedDuelPosition, setSelectedDuelPosition] = useState<
    "LONG" | "SHORT" | null
  >(null);
  const [duelResult, setDuelResult] = useState<any>(null);
  const [duelLoading, setDuelLoading] = useState(false);

  const {
    user,
    stats,
    loading: userLoading,
    loadUserProfile,
    loadStoredUser,
    setUser,
    setStats,
  } = useUser();
  const {
    challenge,
    loading: challengeLoading,
    submitted: challengeSubmitted,
    feedback,
    loadTodayChallenge,
    submitAnswer,
  } = useChallenge();
  const { activeTab, setActiveTab } = useTab();
  const {
    leaderboard,
    userRank,
    loading: leaderboardLoading,
  } = useLeaderboard(user?.id);

  // Initialize app
  useEffect(() => {
    initTelegramApp();

    const storedUser = loadStoredUser();
    if (storedUser) {
      if (storedUser.id) {
        loadUserProfile(storedUser.id);
      }
    }
    setIsInitialized(true);
  }, [loadStoredUser, loadUserProfile]);

  const handleLoginSuccess = async (response: AuthResponse) => {
    setUser(response.user);
    if (response.user.id) {
      await loadUserProfile(response.user.id);
    }
  };

  const handleChallengeSubmit = async (answer: "LONG" | "SHORT") => {
    if (!user) return;
    await submitAnswer(user.id, answer);
    if (stats) {
      setStats({
        ...stats,
        totalScore: stats.totalScore + 10,
      });
    }
  };

  const handleDuelExecute = async () => {
    if (!user || !selectedDuelPosition) return;

    try {
      setDuelLoading(true);

      // For MVP, use the same user as opponent (self-duel for testing)
      const opponentId =
        leaderboard.find((p) => p.userId !== user.id)?.userId || user.id;

      const result = await duelService.executeDuel({
        player1Id: user.id,
        player2Id: opponentId,
        player1Position: selectedDuelPosition,
        player2Position: Math.random() > 0.5 ? "LONG" : "SHORT",
      });

      setDuelResult({
        winner:
          result.duel.winner === "PLAYER1"
            ? "PLAYER1"
            : result.duel.winner === "PLAYER2"
              ? "PLAYER2"
              : "DRAW",
        marketResult: result.duel.marketResult,
        explanation: result.duel.explanation,
        player1Reward: result.duel.player1.reward,
      });

      // Update stats
      if (stats) {
        let newWins = stats.wins;
        let newLosses = stats.losses;
        let newDraws = stats.draws;

        if (result.duel.winner === "PLAYER1") {
          newWins += 1;
        } else if (result.duel.winner === "PLAYER2") {
          newLosses += 1;
        } else {
          newDraws += 1;
        }

        const newStats = {
          ...stats,
          totalDuels: stats.totalDuels + 1,
          wins: newWins,
          losses: newLosses,
          draws: newDraws,
          totalScore: stats.totalScore + result.duel.player1.reward,
          winRate: (newWins / (stats.totalDuels + 1)) * 100,
        };
        setStats(newStats);
      }
    } catch (error) {
      console.error("Duel error:", error);
    } finally {
      setDuelLoading(false);
    }
  };

  if (!isInitialized || userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return <LoginForm onSuccess={handleLoginSuccess} />;
  }

  const tabs = [
    { id: TABS.HOME, label: TAB_TITLES.home },
    { id: TABS.CHALLENGE, label: TAB_TITLES.challenge },
    { id: TABS.DUEL, label: TAB_TITLES.duel },
    { id: TABS.LEADERBOARD, label: TAB_TITLES.leaderboard },
    { id: TABS.PROFILE, label: TAB_TITLES.profile },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} />

      <main className="max-w-2xl mx-auto px-4 py-4 pb-24">
        {/* Navigation Tabs */}
        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === TABS.HOME && (
            <HomeTab
              stats={{
                totalDuels: stats?.totalDuels || 0,
                winRate: stats?.winRate || 0,
                totalScore: stats?.totalScore || 0,
              }}
              onChallengeClick={() => {
                setActiveTab(TABS.CHALLENGE);
                loadTodayChallenge();
              }}
              onDuelClick={() => setActiveTab(TABS.DUEL)}
            />
          )}

          {activeTab === TABS.CHALLENGE && (
            <ChallengeTab
              challenge={challenge}
              loading={challengeLoading}
              submitted={challengeSubmitted}
              feedback={feedback}
              onSubmit={handleChallengeSubmit}
              onReset={() => setActiveTab(TABS.HOME)}
            />
          )}

          {activeTab === TABS.DUEL && (
            <DuelTab
              selectedPosition={selectedDuelPosition}
              loading={duelLoading}
              duelResult={duelResult}
              onPositionSelect={setSelectedDuelPosition}
              onExecuteDuel={handleDuelExecute}
              onReset={() => {
                setActiveTab(TABS.HOME);
                setSelectedDuelPosition(null);
                setDuelResult(null);
              }}
            />
          )}

          {activeTab === TABS.LEADERBOARD && (
            <LeaderboardTab
              leaderboard={leaderboard}
              loading={leaderboardLoading}
              userRank={userRank?.rank}
            />
          )}

          {activeTab === TABS.PROFILE && (
            <ProfileTab
              user={user}
              stats={stats || undefined}
              rank={userRank?.rank}
            />
          )}
        </div>
      </main>
    </div>
  );
}

