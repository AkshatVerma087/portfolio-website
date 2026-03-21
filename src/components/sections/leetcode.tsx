"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { config } from "@/data/config";

type LeetCodeStats = {
  username: string;
  profileUrl: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSubmissions: number;
  acceptanceRate: number;
  ranking: number | null;
  contestRating: number | null;
  attendedContestsCount: number | null;
  calendar: {
    totalSubmissionsPastYear: number;
    totalActiveDays: number;
    maxStreak: number;
    currentStreak: number;
    dailyCounts: Array<{ date: string; count: number }>;
  };
};

const REFRESH_INTERVAL_MS = 1000 * 30;

const monthShort = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const heatClass = (count: number) => {
  if (count <= 0) return "bg-zinc-700/45";
  if (count <= 1) return "bg-emerald-900";
  if (count <= 3) return "bg-emerald-700";
  if (count <= 6) return "bg-emerald-500";
  return "bg-emerald-300";
};

const groupIntoWeeks = (dailyCounts: Array<{ date: string; count: number }>) => {
  if (dailyCounts.length === 0) return [] as Array<Array<{ date: string; count: number }>>;

  const padded = [...dailyCounts];
  const firstDate = new Date(`${padded[0].date}T00:00:00`);
  const firstDow = firstDate.getDay();

  for (let i = 0; i < firstDow; i++) {
    padded.unshift({ date: `pad-start-${i}`, count: -1 });
  }

  while (padded.length % 7 !== 0) {
    padded.push({ date: `pad-end-${padded.length}`, count: -1 });
  }

  const weeks: Array<Array<{ date: string; count: number }>> = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }

  return weeks;
};

const LeetCodeSection = () => {
  const username = config.leetcode?.username;
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);

  const fetchStats = useCallback(async () => {
    if (!username) {
      setError("Add your LeetCode username in config to show stats.");
      setLoading(false);
      return;
    }

    try {
      setError(null);
      const response = await fetch(
        `/api/leetcode?username=${encodeURIComponent(username)}`
      );

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.error || "Failed to load LeetCode stats");
      }

      const data: LeetCodeStats = await response.json();
      setStats(data);
      setUpdatedAt(new Date());
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchStats();
    const timer = setInterval(fetchStats, REFRESH_INTERVAL_MS);

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        fetchStats();
      }
    };

    window.addEventListener("focus", fetchStats);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", fetchStats);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [fetchStats]);

  const statTiles = useMemo(() => {
    if (!stats) return [];

    return [
      { label: "Total Solved", value: stats.totalSolved, accent: "text-emerald-500" },
      { label: "Easy", value: stats.easySolved, accent: "text-emerald-400" },
      { label: "Medium", value: stats.mediumSolved, accent: "text-amber-400" },
      { label: "Hard", value: stats.hardSolved, accent: "text-rose-400" },
      {
        label: "Acceptance",
        value: `${stats.acceptanceRate}%`,
        accent: "text-sky-400",
      },
      {
        label: "Ranking",
        value: stats.ranking ? `#${stats.ranking.toLocaleString()}` : "-",
        accent: "text-violet-400",
      },
      {
        label: "Contest Rating",
        value: stats.contestRating ? stats.contestRating.toFixed(2) : "-",
        accent: "text-orange-400",
      },
      {
        label: "Contests",
        value: stats.attendedContestsCount ?? "-",
        accent: "text-cyan-400",
      },
    ];
  }, [stats]);

  const weeklyGrid = useMemo(() => {
    if (!stats?.calendar?.dailyCounts) return [];
    return groupIntoWeeks(stats.calendar.dailyCounts);
  }, [stats]);

  const monthLabels = useMemo(() => {
    if (!weeklyGrid.length) return [] as Array<{ label: string; col: number }>;

    const labels: Array<{ label: string; col: number }> = [];
    let prevMonth = -1;

    weeklyGrid.forEach((week, colIdx) => {
      const firstRealDay = week.find((d) => !d.date.startsWith("pad-"));
      if (!firstRealDay) return;
      const month = new Date(`${firstRealDay.date}T00:00:00`).getMonth();
      if (month !== prevMonth) {
        labels.push({ label: monthShort[month], col: colIdx });
        prevMonth = month;
      }
    });

    return labels;
  }, [weeklyGrid]);

  return (
    <SectionWrapper id="leetcode" className="min-h-[90vh] max-w-7xl mx-auto px-4">
      <SectionHeader
        id="leetcode"
        title="LeetCode"
        desc="Resume-ready coding profile metrics fetched in real time from LeetCode API."
      />

      <Card className="border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-cyan-500/5 to-transparent dark:from-emerald-400/10 dark:via-cyan-400/5 dark:to-transparent backdrop-blur-md shadow-[0_0_35px_rgba(16,185,129,0.18)]">
        <CardHeader className="flex flex-row items-center justify-between gap-4">
          <div>
            <CardTitle className="text-2xl md:text-4xl tracking-tight text-zinc-900 dark:text-zinc-50">
              {username || "LeetCode"}
            </CardTitle>
            <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-300 mt-1">
              {loading ? "Fetching latest stats..." : "Realtime snapshot"}
            </p>
          </div>
          {stats?.profileUrl && (
            <Link
              href={stats.profileUrl}
              target="_blank"
              className="rounded-md border border-emerald-500/50 bg-emerald-500/10 px-3 py-1.5 text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
            >
              Open Profile
            </Link>
          )}
        </CardHeader>

        <CardContent>
          {error && (
            <p className="text-sm text-rose-500 dark:text-rose-400">{error}</p>
          )}

          {!error && stats && (
            <div className="mb-5 rounded-xl border border-zinc-700/80 bg-zinc-950/70 p-4">
              <div className="w-full">
                <div className="mb-3 flex items-center justify-between gap-6">
                  <p className="text-xl font-semibold text-zinc-100">
                    {stats.calendar.totalSubmissionsPastYear} submissions in the past one year
                  </p>
                  <div className="flex items-center gap-6 text-sm text-zinc-300">
                    <span>
                      Total active days: <b className="text-zinc-100">{stats.calendar.totalActiveDays}</b>
                    </span>
                    <span>
                      Max streak: <b className="text-zinc-100">{stats.calendar.maxStreak}</b>
                    </span>
                    <span>
                      Current streak: <b className="text-zinc-100">{stats.calendar.currentStreak}</b>
                    </span>
                  </div>
                </div>

                <div className="relative">
                  <div className="mb-2 h-4 relative">
                    {monthLabels.map((m) => (
                      <span
                        key={`${m.label}-${m.col}`}
                        className="absolute text-xs text-zinc-400"
                        style={{
                          left: `${
                            (m.col / Math.max(weeklyGrid.length - 1, 1)) * 100
                          }%`,
                        }}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>

                  <div
                    className="grid grid-flow-col grid-rows-7 gap-[3px] w-full"
                    style={{ gridAutoColumns: "minmax(0, 1fr)" }}
                  >
                    {weeklyGrid.flatMap((week) => week).map((day, idx) => {
                      const isPad = day.date.startsWith("pad-");
                      return (
                        <div
                          key={`${day.date}-${idx}`}
                          title={isPad ? "" : `${day.date}: ${day.count} submissions`}
                          className={`w-full aspect-square rounded-[2px] ${
                            isPad ? "opacity-0" : heatClass(day.count)
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!error && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              {statTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-zinc-50/80 dark:bg-zinc-900/80 p-3 md:p-4"
                >
                  <p className="text-xs uppercase tracking-wide text-zinc-600 dark:text-zinc-400 font-semibold">
                    {tile.label}
                  </p>
                  <p className={`mt-1 text-2xl md:text-3xl font-bold ${tile.accent}`}>
                    {tile.value}
                  </p>
                </div>
              ))}
            </div>
          )}

          {!error && stats && (
            <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
              Updated: {updatedAt ? updatedAt.toLocaleTimeString() : "-"} | Live refresh every 30s
            </p>
          )}
        </CardContent>
      </Card>
    </SectionWrapper>
  );
};

export default LeetCodeSection;
