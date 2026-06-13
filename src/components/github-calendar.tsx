"use client";

import { cloneElement, useCallback, useEffect, useRef, useState } from "react";
import { GitHubCalendar } from "react-github-calendar";
import type { ReactElement, SVGProps } from "react";

// Local type — compatible with both react-github-calendar and react-activity-calendar
type Contribution = { date: string; count: number; level: number };
type Stats = { total: number; streak: number; longestStreak: number; activeDays: number };
type Tip = { date: string; count: number; x: number; y: number } | null;

function computeStats(activities: Contribution[]): Stats {
  const sorted = [...activities].sort((a, b) => a.date.localeCompare(b.date));
  let total = 0, activeDays = 0, longestStreak = 0, currentRun = 0;

  for (const a of sorted) {
    total += a.count;
    if (a.count > 0) {
      activeDays++;
      currentRun++;
      longestStreak = Math.max(longestStreak, currentRun);
    } else {
      currentRun = 0;
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  let streak = 0;
  for (let i = sorted.length - 1; i >= 0; i--) {
    if (sorted[i].date > today) continue;
    if (sorted[i].count > 0) streak++;
    else break;
  }

  return { total, streak, longestStreak, activeDays };
}

function fmt(d: string) {
  return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "short", month: "short", day: "numeric", year: "numeric",
  });
}

export function GithubCalendar({ username }: { username: string }) {
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [tip, setTip] = useState<Tip>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((r) => r.json())
      .then((d) => setStats(computeStats(d.contributions as Contribution[])))
      .catch(() => {});
  }, [username]);

  const renderBlock = useCallback(
    (block: ReactElement<SVGProps<SVGRectElement>>, activity: Contribution) =>
      cloneElement(block, {
        "data-date": activity.date,
        "data-count": String(activity.count),
      } as SVGProps<SVGRectElement>),
    [],
  );

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.target as Element;
    const date = el.getAttribute("data-date");
    const count = el.getAttribute("data-count");
    if (date && count !== null) {
      const rect = gridRef.current!.getBoundingClientRect();
      setTip({ date, count: +count, x: e.clientX - rect.left, y: e.clientY - rect.top });
    } else {
      setTip(null);
    }
  }, []);

  const statCards = stats
    ? [
        { num: stats.total.toLocaleString(), label: "CONTRIBUTIONS" },
        { num: `${stats.streak}D`, label: "CURRENT STREAK" },
        { num: `${stats.longestStreak}D`, label: "BEST STREAK" },
        { num: stats.activeDays.toLocaleString(), label: "ACTIVE DAYS" },
      ]
    : null;

  return (
    <div className="gh-cal">
      {/* header */}
      <div className="gh-cal-bar">
        <div className="gh-cal-title">
          <span className="gh-blink" aria-hidden="true">▮</span>
          <span>COMMIT LOG</span>
        </div>
        <a
          className="gh-cal-link"
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          @{username} &#8599;
        </a>
      </div>

      {/* stats HUD */}
      {statCards && (
        <div className="gh-stats">
          {statCards.map((s) => (
            <div className="gh-stat" key={s.label}>
              <span className="gh-stat-num">{s.num}</span>
              <span className="gh-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* calendar + tooltip — client-only to avoid SSR/hydration mismatch */}
      <div
        className="gh-cal-grid"
        ref={gridRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTip(null)}
      >
        {mounted ? (
          <GitHubCalendar
            username={username}
            colorScheme="dark"
            theme={{ dark: ["#1a1a1a", "#4d0007", "#8c000f", "#c20011", "#e60012"] }}
            blockSize={13}
            blockMargin={4}
            fontSize={12}
            renderBlock={renderBlock}
            showTotalCount={false}
            showColorLegend={false}
            style={{ width: "100%", maxWidth: "100%" }}
          />
        ) : (
          <div className="gh-cal-skeleton" aria-hidden="true" />
        )}

        {tip && (
          <div
            className="gh-tooltip"
            style={{ left: tip.x, top: tip.y }}
            role="tooltip"
          >
            <span className="gh-tt-count">
              {tip.count === 0 ? "No commits" : `${tip.count} commit${tip.count !== 1 ? "s" : ""}`}
            </span>
            <span className="gh-tt-date">{fmt(tip.date)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
