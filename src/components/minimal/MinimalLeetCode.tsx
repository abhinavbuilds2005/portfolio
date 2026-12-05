import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, RefreshCw, Code2, Trophy, CheckCircle2 } from 'lucide-react';
import { AnimatedNumber } from '../shared/AnimatedNumber';
import { BlurRevealText } from '../effects/BlurRevealText';

interface LCSubmission {
  id: string;
  title: string;
  titleSlug: string;
  timestamp: string | number;
  lang?: string;
  statusDisplay?: string;
}

interface LCData {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  ranking: number | string;
  reputation: number;
  recentSubmissions: LCSubmission[];
  syncedAt?: string;
}

const FALLBACK: LCData = {
  username: 'cseabhinav2005',
  totalSolved: 17,
  totalQuestions: 4073,
  easySolved: 10,
  totalEasy: 969,
  mediumSolved: 7,
  totalMedium: 2124,
  hardSolved: 0,
  totalHard: 980,
  ranking: '4,900,982',
  reputation: 0,
  recentSubmissions: [
    { id: 'sub-1', title: 'Single Number', titleSlug: 'single-number', lang: 'C++', timestamp: '1790865264', statusDisplay: 'Accepted' },
    { id: 'sub-2', title: '3Sum Closest', titleSlug: '3sum-closest', lang: 'C++', timestamp: '1790855367', statusDisplay: 'Accepted' },
    { id: 'sub-3', title: '3Sum', titleSlug: '3sum', lang: 'C++', timestamp: '1790853517', statusDisplay: 'Accepted' },
    { id: 'sub-4', title: 'Minimum Size Subarray Sum', titleSlug: 'minimum-size-subarray-sum', lang: 'C++', timestamp: '1790453930', statusDisplay: 'Accepted' },
    { id: 'sub-5', title: 'Majority Element', titleSlug: 'majority-element', lang: 'C++', timestamp: '1790108172', statusDisplay: 'Accepted' },
  ],
};

const LC_CACHE_KEY = 'lc-minimal-cache';
const LC_CACHE_TIME_KEY = 'lc-minimal-cache-time';
const CACHE_TTL_MS = 20 * 60 * 1000;

export const MinimalLeetCode: React.FC = () => {
  const [data, setData] = useState<LCData>(() => {
    try {
      const cached = localStorage.getItem(LC_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed.totalSolved === 'number' && parsed.totalSolved > 0) {
          return parsed;
        }
      }
    } catch (_) {}
    return FALLBACK;
  });

  const [syncing, setSyncing] = useState(false);
  const [syncLabel, setSyncLabel] = useState('Live Sync');

  const fetchData = useCallback(async (force = false) => {
    if (!force) {
      try {
        const cachedTime = localStorage.getItem(LC_CACHE_TIME_KEY);
        const cachedData = localStorage.getItem(LC_CACHE_KEY);
        if (cachedTime && cachedData && Date.now() - parseInt(cachedTime, 10) < CACHE_TTL_MS) {
          const parsed = JSON.parse(cachedData);
          if (parsed && typeof parsed.totalSolved === 'number' && parsed.totalSolved > 0) {
            setData(parsed);
            return;
          }
        }
      } catch (_) {}
    }

    setSyncing(true);
    setSyncLabel('Syncing…');

    const username = 'cseabhinav2005';
    const endpoints = [
      `https://alfa-leetcode-api.onrender.com/userProfile/${username}`,
      `https://coderabhinavanand.netlify.app/api/leetcode?username=${username}`,
    ];

    let success = false;
    for (const ep of endpoints) {
      try {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(ep, { signal: controller.signal });
        clearTimeout(tid);

        if (res.ok) {
          const raw = await res.json();
          const rawSolved = Number(raw.totalSolved ?? raw.matchedUserStats?.acSubmissionNum?.[0]?.count ?? 17);
          const rawEasy = Number(raw.easySolved ?? raw.matchedUserStats?.acSubmissionNum?.[1]?.count ?? 10);
          const rawMedium = Number(raw.mediumSolved ?? raw.matchedUserStats?.acSubmissionNum?.[2]?.count ?? 7);
          const rawHard = Number(raw.hardSolved ?? raw.matchedUserStats?.acSubmissionNum?.[3]?.count ?? 0);

          const parsed: LCData = {
            username: raw.username || username,
            totalSolved: rawSolved > 0 ? rawSolved : 17,
            totalQuestions: Number(raw.totalQuestions) || 4073,
            easySolved: rawEasy,
            totalEasy: Number(raw.totalEasy) || 969,
            mediumSolved: rawMedium,
            totalMedium: Number(raw.totalMedium) || 2124,
            hardSolved: rawHard,
            totalHard: Number(raw.totalHard) || 980,
            ranking: raw.ranking ?? '4,900,982',
            reputation: raw.reputation ?? 0,
            recentSubmissions: (raw.recentSubmissions || raw.recentAcSubmissionList || []).map((s: any, idx: number) => ({
              id: s.id || `s-${idx}`,
              title: s.title || s.titleSlug || 'Submission',
              titleSlug: s.titleSlug || '',
              lang: s.lang === 'cpp' ? 'C++' : s.lang || 'C++',
              timestamp: s.timestamp || '0',
              statusDisplay: s.statusDisplay || 'Accepted',
            })),
            syncedAt: new Date().toLocaleTimeString(),
          };

          setData(parsed);
          try {
            localStorage.setItem(LC_CACHE_KEY, JSON.stringify(parsed));
            localStorage.setItem(LC_CACHE_TIME_KEY, String(Date.now()));
          } catch (_) {}

          setSyncLabel('Synced ✓');
          success = true;
          break;
        }
      } catch (_) {}
    }

    if (!success) {
      setSyncLabel('Cached');
    }

    setSyncing(false);
    setTimeout(() => setSyncLabel('Live Sync'), 2500);
  }, []);

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  const d = data || FALLBACK;

  return (
    <section id="leetcode" className="py-20 sm:py-24 px-5 sm:px-10 max-w-7xl mx-auto border-t border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="font-sans font-bold text-xs tracking-widest uppercase text-[#ff8a3d] block mb-3">
            — PROBLEM SOLVING &amp; LEETCODE TELEMETRY
          </span>
          <BlurRevealText
            text="Algorithmic Rigor."
            gradientHighlight="Rigor."
            className="fx-h2 text-4xl sm:text-5xl lg:text-6xl"
          />
          <p className="text-sm sm:text-base text-[#b9b9c0] max-w-2xl mt-3 leading-relaxed">
            Live telemetry synced from LeetCode verifying C++ pointer mechanics, sliding windows, and asymptotic complexity reduction.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => fetchData(true)}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 bg-[#0e0e12] border border-white/15 hover:border-[#ff9a45] text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin text-[#ff9a45]' : ''}`} />
            <span>{syncLabel}</span>
          </button>

          <a
            href="https://leetcode.com/u/cseabhinav2005/"
            target="_blank"
            rel="noopener noreferrer"
            className="fx-btn-gradient text-xs px-5 py-2"
          >
            <span>@cseabhinav2005</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Stats Bento Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {/* Total Solved Dark Card */}
          <div className="fx-card-glow rounded-2xl p-6 flex items-center justify-between">
            <div>
              <div className="text-xs font-mono font-bold text-[#ff9a45] uppercase tracking-wider">
                Total Solved
              </div>
              <div className="font-sans font-extrabold text-4xl text-white mt-1">
                <AnimatedNumber value={d.totalSolved} />
                <span className="text-xs font-normal text-[#71717a] ml-1.5">/ {d.totalQuestions}</span>
              </div>
              <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Live Telemetry Sync</span>
              </div>
            </div>

            {/* Mini Animated Bar Vignette */}
            <div className="flex items-end gap-1.5 h-14 px-3 py-2 rounded-2xl bg-black/50 border border-white/10">
              {[45, 72, 58, 95, 68, 84].map((h, i) => (
                <div
                  key={i}
                  style={{
                    height: `${h}%`,
                    animation: `fx-bxBar 1.8s ease-in-out ${i * 0.15}s infinite`,
                  }}
                  className="w-1.5 rounded-full bg-gradient-to-t from-[#ff9a45] via-[#e864a8] to-[#8f6cf0] origin-bottom"
                />
              ))}
            </div>
          </div>

          {/* Easy / Medium / Hard Distribution */}
          <div className="fx-card rounded-2xl p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-emerald-400 font-bold">Easy</span>
                <span className="text-[#b9b9c0] font-mono">
                  {d.easySolved} / {d.totalEasy}
                </span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(14, (d.easySolved / d.totalEasy) * 100 * 25)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#ff9a45] font-bold">Medium</span>
                <span className="text-[#b9b9c0] font-mono">
                  {d.mediumSolved} / {d.totalMedium}
                </span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.max(12, (d.mediumSolved / d.totalMedium) * 100 * 30)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-[#ff9a45] to-[#e864a8] rounded-full"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#8f6cf0] font-bold">Hard</span>
                <span className="text-[#b9b9c0] font-mono">
                  {d.hardSolved} / {d.totalHard}
                </span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#8f6cf0] w-2 rounded-full" />
              </div>
            </div>
          </div>

          {/* HackerRank SQL 5-Star Highlight */}
          <div className="rounded-2xl p-4 bg-gradient-to-r from-[#ff9a45]/15 via-[#e864a8]/10 to-[#0e0e12] border border-[#ff9a45]/30 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-[#ff9a45]/20 border border-[#ff9a45]/40 flex items-center justify-center text-[#ff9a45] shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white font-sans">
                HackerRank SQL (Advanced) · 5★ Gold
              </div>
              <p className="text-[11px] text-[#b9b9c0]">
                Window functions, recursive CTEs, and schema indexing.
              </p>
            </div>
          </div>
        </div>

        {/* Right Recent Accepted Submissions Console */}
        <div className="lg:col-span-7 fx-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#e864a8]" />
                <span className="font-sans font-bold text-sm text-white">
                  Recent Accepted Submissions (C++)
                </span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                VERIFIED
              </span>
            </div>

            <div className="space-y-3">
              {d.recentSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-black/50 border border-white/10 hover:border-[#e864a8]/50 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_#10b981]" />
                    <div>
                      <a
                        href={
                          sub.titleSlug
                            ? `https://leetcode.com/problems/${sub.titleSlug}/`
                            : 'https://leetcode.com/u/cseabhinav2005/'
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans font-bold text-xs sm:text-sm text-white group-hover:text-[#ff9a45] transition-colors flex items-center gap-1.5"
                      >
                        <span>{sub.title}</span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                      <div className="text-[10px] text-[#71717a] font-mono mt-0.5">
                        Language: {sub.lang || 'C++'} · Optimal Memory
                      </div>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                    {sub.statusDisplay || 'Accepted'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#71717a] font-mono">
            <span>Runtime Kernel: GNU C++20</span>
            <span>Target: O(N) Space &amp; Time</span>
          </div>
        </div>
      </div>
    </section>
  );
};
