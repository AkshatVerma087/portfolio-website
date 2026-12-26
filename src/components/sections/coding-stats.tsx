"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { SiCodechef, SiGithub, SiLeetcode } from "react-icons/si";

type GithubStats = {
  publicRepos: number;
  followers: number;
  stars: number;
  topLanguages: { name: string; count: number }[];
};

// Contest figures change rarely and these sites have no CORS-friendly API,
// so they are kept here. Update them when your ratings change.
const CP_PROFILES = [
  {
    site: "LeetCode",
    icon: SiLeetcode,
    handle: config.leetcode.username,
    url: `https://leetcode.com/u/${config.leetcode.username}/`,
    accent: "text-amber-500",
    border: "border-amber-500/40",
    stats: [
      { label: "Problems solved", value: "600+" },
      { label: "Contest rating", value: "1658" },
      { label: "Top", value: "19%" },
      { label: "Medium / Hard", value: "360+ / 70+" },
    ],
  },
  {
    site: "CodeChef",
    icon: SiCodechef,
    handle: config.codechef.username,
    url: `https://www.codechef.com/users/${config.codechef.username}`,
    accent: "text-orange-400",
    border: "border-orange-400/40",
    stats: [{ label: "Rating", value: String(config.codechef.rating) }],
  },
];

const CodingStatsSection = () => {
  const user = config.github.username;
  const [gh, setGh] = useState<GithubStats | null>(null);
  const [ghError, setGhError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${user}`),
          fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`),
        ]);
        if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API error");
        const profile = await profileRes.json();
        const repos: { stargazers_count: number; language: string | null; fork: boolean }[] =
          await reposRes.json();
        const own = repos.filter((r) => !r.fork);
        const langs: Record<string, number> = {};
        own.forEach((r) => {
          if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
        });
        if (cancelled) return;
        setGh({
          publicRepos: profile.public_repos ?? own.length,
          followers: profile.followers ?? 0,
          stars: own.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
          topLanguages: Object.entries(langs)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5),
        });
      } catch {
        if (!cancelled) setGhError(true);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const ghTiles = [
    { label: "Public repos", value: gh?.publicRepos },
    { label: "Stars earned", value: gh?.stars },
    { label: "Followers", value: gh?.followers },
  ];
  const langTotal = gh?.topLanguages.reduce((s, l) => s + l.count, 0) || 1;

  return (
    <SectionWrapper id="coding-stats" className="max-w-7xl mx-auto px-4 py-20">
      <SectionHeader
        id="coding-stats"
        title="Coding Stats"
        desc="Competitive programming and open-source activity."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="flex flex-col gap-6">
          {CP_PROFILES.map((p) => {
            const Icon = p.icon;
            return (
              <Card
                key={p.site}
                className={`${p.border} bg-white/70 dark:bg-black/60 backdrop-blur-md`}
              >
                <CardHeader className="flex flex-row items-center justify-between gap-4 pb-3">
                  <div className="flex items-center gap-3">
                    <Icon className={`text-3xl ${p.accent}`} />
                    <div>
                      <CardTitle className="text-xl text-zinc-900 dark:text-zinc-50">
                        {p.site}
                      </CardTitle>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">@{p.handle}</p>
                    </div>
                  </div>
                  <Link
                    href={p.url}
                    target="_blank"
                    className="rounded-md border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    Profile
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {p.stats.map((s) => (
                      <div
                        key={s.label}
                        className="rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-zinc-50/80 dark:bg-zinc-900/80 p-3"
                      >
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold">
                          {s.label}
                        </p>
                        <p className={`mt-1 text-2xl font-bold ${p.accent}`}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="border-sky-500/40 bg-white/70 dark:bg-black/60 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between gap-4 pb-3">
            <div className="flex items-center gap-3">
              <SiGithub className="text-3xl text-zinc-900 dark:text-zinc-50" />
              <div>
                <CardTitle className="text-xl text-zinc-900 dark:text-zinc-50">GitHub</CardTitle>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">@{user}</p>
              </div>
            </div>
            <Link
              href={`https://github.com/${user}`}
              target="_blank"
              className="rounded-md border border-zinc-300 dark:border-zinc-700 px-3 py-1.5 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Profile
            </Link>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-3 gap-3">
              {ghTiles.map((t) => (
                <div
                  key={t.label}
                  className="rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-zinc-50/80 dark:bg-zinc-900/80 p-3"
                >
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold">{t.label}</p>
                  <p className="mt-1 text-2xl font-bold text-sky-500">
                    {t.value ?? (ghError ? "—" : "…")}
                  </p>
                </div>
              ))}
            </div>

            {gh && gh.topLanguages.length > 0 && (
              <div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold mb-2">
                  Most used languages (by repo)
                </p>
                <div className="space-y-2">
                  {gh.topLanguages.map((l) => (
                    <div key={l.name} className="flex items-center gap-3 text-sm">
                      <span className="w-24 shrink-0 text-zinc-700 dark:text-zinc-300">{l.name}</span>
                      <div className="h-2.5 flex-1 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-sky-500"
                          style={{ width: `${(l.count / langTotal) * 100}%` }}
                        />
                      </div>
                      <span className="w-6 text-right text-zinc-500">{l.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-semibold mb-2">
                Contributions in the last year
              </p>
              <div className="rounded-xl border border-zinc-300/70 dark:border-zinc-700/80 bg-white p-3 overflow-x-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://ghchart.rshah.org/0ea5e9/${user}`}
                  alt={`${user}'s GitHub contribution chart`}
                  className="w-full min-w-[560px]"
                  loading="lazy"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};

export default CodingStatsSection;
