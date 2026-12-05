import React, { useEffect, useState } from 'react';
import { Code2, ArrowUpRight, Star, GitFork } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface GithubProfile {
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
}

interface CachedTelemetry {
  timestamp: number;
  profile: GithubProfile;
  repos: GithubRepo[];
}

const CACHE_KEY = 'netdev_github_v1';
const CACHE_TTL_MS = 15 * 60 * 1000;

const FALLBACK_DATA: { profile: GithubProfile; repos: GithubRepo[] } = {
  profile: {
    public_repos: 18,
    followers: 24,
    following: 16,
    html_url: 'https://github.com/Yovezevy',
  },
  repos: [
    {
      id: 1,
      name: 'Web-Portfolio',
      description: 'Interactive Network Engineer & React Portfolio with WebGL & Failover Simulators',
      language: 'TypeScript',
      stargazers_count: 5,
      forks_count: 1,
      html_url: 'https://github.com/Yovezevy/Web-Portfolio',
    },
    {
      id: 2,
      name: 'mikrotik-recursive-lab',
      description: 'Dual-WAN recursive failover & Queue Tree PCQ templates for RouterOS v7',
      language: 'RouterOS',
      stargazers_count: 4,
      forks_count: 2,
      html_url: 'https://github.com/Yovezevy',
    },
    {
      id: 3,
      name: 'wazuh-fortigate-rules',
      description: 'Custom decoders and syslog correlation pipelines for FortiGate + Wazuh SIEM',
      language: 'XML',
      stargazers_count: 3,
      forks_count: 1,
      html_url: 'https://github.com/Yovezevy',
    },
  ],
};

export const GithubTelemetryWidget: React.FC = () => {
  const { tx } = useLanguage();
  const [data, setData] = useState<{ profile: GithubProfile; repos: GithubRepo[] }>(FALLBACK_DATA);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadGithub = async () => {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw) as CachedTelemetry;
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setData({ profile: cached.profile, repos: cached.repos });
              setIsLive(true);
            }
            return;
          }
        }

        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/Yovezevy'),
          fetch('https://api.github.com/users/Yovezevy/repos?sort=updated&per_page=6'),
        ]);

        if (!userRes.ok || !reposRes.ok) return;

        const profile = (await userRes.json()) as GithubProfile;
        const repos = (await reposRes.json()) as GithubRepo[];

        if (!cancelled && Array.isArray(repos) && repos.length > 0) {
          const next = { profile, repos };
          setData(next);
          setIsLive(true);
          sessionStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), ...next })
          );
        }
      } catch {
        // Keep clean fallback telemetry on offline / rate limit
      }
    };

    loadGithub();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="p-6 md:p-8 bg-[#0a0a0a] border border-[rgba(242,242,238,0.12)] rounded-lg font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(242,242,238,0.08)] mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-blue-400 uppercase tracking-widest mb-1">
            <Code2 className="w-4 h-4" />
            <span>GITHUB TELEMETRY // @YOVEZEVY</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] tracking-wide">
            {tx('LIVE REPOSITORY & COMMIT NOC FEED', 'TELEMETRI REPOSITORI GITHUB LIVE')}
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span>{isLive ? 'API SYNCED' : 'CACHED NODE'}</span>
          </span>
          <a
            href={data.profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1 border border-[rgba(242,242,238,0.18)] hover:border-blue-400 text-[#f2f2ee] rounded"
          >
            <span>GITHUB</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-[#111111] border border-[rgba(242,242,238,0.08)] rounded-lg text-xs">
        <div>
          <span className="text-[10px] text-[#52524e] uppercase block">PUBLIC REPOS</span>
          <span className="text-xl font-bold text-blue-400 tabular-nums">
            {data.profile.public_repos}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-[#52524e] uppercase block">FOLLOWERS</span>
          <span className="text-xl font-bold text-[#f2f2ee] tabular-nums">
            {data.profile.followers}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-[#52524e] uppercase block">ACTIVE STACK</span>
          <span className="text-sm font-bold text-cyan-400">TS • REACT • ROUTEROS</span>
        </div>
      </div>

      {/* Repo Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.repos.slice(0, 6).map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-[#111111] border border-[rgba(242,242,238,0.08)] hover:border-blue-400/50 rounded-lg flex flex-col justify-between transition-colors group"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#f2f2ee] font-bold group-hover:text-blue-300 truncate">
                  {repo.name}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#52524e] group-hover:text-blue-400 shrink-0" />
              </div>
              <p className="font-sans text-xs text-[#8a8a86] line-clamp-2 mb-3">
                {repo.description || 'Infrastructure automation & systems engineering repository.'}
              </p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-[#8a8a86] pt-2 border-t border-[rgba(242,242,238,0.06)]">
              <span className="text-blue-400">{repo.language || 'Config'}</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <Star className="w-3 h-3" />
                  {repo.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork className="w-3 h-3" />
                  {repo.forks_count}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
