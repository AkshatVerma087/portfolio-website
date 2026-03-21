import { NextResponse } from "next/server";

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

const LEETCODE_GRAPHQL_ENDPOINT = "https://leetcode.com/graphql";

const normalizeUsername = (value: string) => {
  const trimmed = value.trim();
  if (!trimmed) return "";

  if (!trimmed.includes("leetcode.com")) return trimmed;

  try {
    const url = new URL(trimmed);
    const parts = url.pathname.split("/").filter(Boolean);
    if (parts.length === 0) return "";
    if (parts[0] === "u" && parts[1]) return parts[1];
    return parts[0];
  } catch {
    return trimmed;
  }
};

const query = `
  query userPublicProfile($username: String!) {
    matchedUser(username: $username) {
      username
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      profile {
        ranking
      }
      userCalendar {
        totalActiveDays
        streak
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
    }
  }
`;

const toIsoDate = (timestampSec: number) =>
  new Date(timestampSec * 1000).toISOString().slice(0, 10);

const getPastYearDailyCounts = (rawCalendar: Record<string, number>) => {
  const end = new Date();
  const start = new Date();
  start.setDate(end.getDate() - 364);

  const mapByIsoDate = new Map<string, number>();
  Object.entries(rawCalendar).forEach(([ts, count]) => {
    const tsNum = Number(ts);
    if (!Number.isNaN(tsNum)) {
      mapByIsoDate.set(toIsoDate(tsNum), Number(count) || 0);
    }
  });

  const dailyCounts: Array<{ date: string; count: number }> = [];
  const cursor = new Date(start);
  while (cursor <= end) {
    const key = cursor.toISOString().slice(0, 10);
    dailyCounts.push({ date: key, count: mapByIsoDate.get(key) ?? 0 });
    cursor.setDate(cursor.getDate() + 1);
  }

  return dailyCounts;
};

const getMaxStreak = (dailyCounts: Array<{ date: string; count: number }>) => {
  let max = 0;
  let current = 0;
  for (const day of dailyCounts) {
    if (day.count > 0) {
      current += 1;
      if (current > max) max = current;
    } else {
      current = 0;
    }
  }
  return max;
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const username = normalizeUsername(searchParams.get("username")?.trim() || "");

  if (!username) {
    return NextResponse.json({ error: "username is required" }, { status: 400 });
  }

  try {
    const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "failed to fetch LeetCode data" },
        { status: response.status }
      );
    }

    const payload = await response.json();
    const hasGraphQLErrors = Array.isArray(payload?.errors) && payload.errors.length > 0;
    if (hasGraphQLErrors && !payload?.data?.matchedUser) {
      return NextResponse.json(
        { error: payload.errors[0]?.message || "LeetCode GraphQL query failed" },
        { status: 502 }
      );
    }

    const matchedUser = payload?.data?.matchedUser;

    if (!matchedUser) {
      return NextResponse.json(
        { error: "LeetCode user not found" },
        { status: 404 }
      );
    }

    const ac = matchedUser.submitStatsGlobal?.acSubmissionNum ?? [];
    const total = matchedUser.submitStatsGlobal?.totalSubmissionNum ?? [];

    const getCount = (arr: any[], difficulty: string) =>
      Number(arr.find((item) => item.difficulty === difficulty)?.count ?? 0);

    const totalSolved = getCount(ac, "All");
    const easySolved = getCount(ac, "Easy");
    const mediumSolved = getCount(ac, "Medium");
    const hardSolved = getCount(ac, "Hard");
    const totalSubmissions = getCount(total, "All");

    const acceptanceRate =
      totalSubmissions > 0 ? (totalSolved / totalSubmissions) * 100 : 0;

    const rankingRaw = matchedUser?.profile?.ranking;
    const contestRanking = payload?.data?.userContestRanking;
    const userCalendar = matchedUser?.userCalendar;

    const rawSubmissionCalendar = JSON.parse(
      userCalendar?.submissionCalendar || "{}"
    ) as Record<string, number>;
    const dailyCounts = getPastYearDailyCounts(rawSubmissionCalendar);
    const totalSubmissionsPastYear = dailyCounts.reduce(
      (acc, day) => acc + day.count,
      0
    );
    const maxStreak = getMaxStreak(dailyCounts);

    const normalized: LeetCodeStats = {
      username,
      profileUrl: `https://leetcode.com/u/${username}/`,
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      totalSubmissions,
      acceptanceRate: Number(acceptanceRate.toFixed(2)),
      ranking: typeof rankingRaw === "number" ? rankingRaw : null,
      contestRating:
        typeof contestRanking?.rating === "number"
          ? Number(contestRanking.rating.toFixed(2))
          : null,
      attendedContestsCount:
        typeof contestRanking?.attendedContestsCount === "number"
          ? contestRanking.attendedContestsCount
          : null,
      calendar: {
        totalSubmissionsPastYear,
        totalActiveDays:
          typeof userCalendar?.totalActiveDays === "number"
            ? userCalendar.totalActiveDays
            : 0,
        maxStreak,
        currentStreak:
          typeof userCalendar?.streak === "number" ? userCalendar.streak : 0,
        dailyCounts,
      },
    };

    return NextResponse.json(normalized);
  } catch {
    return NextResponse.json(
      { error: "unable to reach LeetCode endpoint" },
      { status: 500 }
    );
  }
}
