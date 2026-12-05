import React, { useState, useEffect, useRef } from 'react';
import { Wifi, AlertTriangle, RotateCcw, Server, Shield, Activity } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

interface SyslogLine {
  time: string;
  level: 'INFO' | 'WARN' | 'OK';
  message: string;
}

export const FailoverSimulator: React.FC = () => {
  const { tx } = useLanguage();
  const { playAlert, playSuccess } = useSound();
  const [isp1Up, setIsp1Up] = useState(true);
  const [isSwitching, setIsSwitching] = useState(false);
  const [failoverTimer, setFailoverTimer] = useState<number>(0);
  const [activeRoute, setActiveRoute] = useState<'ISP-1' | 'ISP-2'>('ISP-1');
  const [logs, setLogs] = useState<SyslogLine[]>([
    { time: '00:00:01', level: 'INFO', message: 'recursive check-gateway=ping target=1.1.1.1 (ISP-1) -> UP (11.2ms)' },
    { time: '00:00:02', level: 'OK', message: 'default route distance=1 active via ISP-1 Primary Fiber' },
  ]);

  const timerRef = useRef<number | null>(null);

  const nowStamp = () => {
    const d = new Date();
    return d.toTimeString().slice(0, 8);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleToggleIsp1 = () => {
    if (isSwitching) return;

    if (isp1Up) {
      // Simulate fiber cut on ISP-1 -> failover to ISP-2 in ~2.1s
      setIsp1Up(false);
      setIsSwitching(true);
      setFailoverTimer(0);
      playAlert();

      setLogs((prev) => [
        ...prev.slice(-5),
        {
          time: nowStamp(),
          level: 'WARN',
          message: 'probe timeout 1.1.1.1 via eth1 (ISP-1 FIBER CUT DETECTED)',
        },
      ]);

      const start = performance.now();
      timerRef.current = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        if (elapsed >= 2.1) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setFailoverTimer(2.1);
          setActiveRoute('ISP-2');
          setIsSwitching(false);
          playSuccess();
          setLogs((prev) => [
            ...prev.slice(-5),
            {
              time: nowStamp(),
              level: 'OK',
              message: 'distance=2 promoted -> 100% campus traffic rerouted via ISP-2 (2.10s SLA)',
            },
          ]);
        } else {
          setFailoverTimer(Number(elapsed.toFixed(2)));
        }
      }, 60);
    } else {
      // Restore ISP-1 primary link
      setIsp1Up(true);
      setActiveRoute('ISP-1');
      setFailoverTimer(0.8);
      playSuccess();
      setLogs((prev) => [
        ...prev.slice(-5),
        {
          time: nowStamp(),
          level: 'INFO',
          message: '1.1.1.1 reachable (10.9ms) — preempting primary route back to ISP-1',
        },
      ]);
    }
  };

  return (
    <div className="p-6 md:p-8 bg-[#0a0a0a] border border-[rgba(242,242,238,0.12)] rounded-lg font-mono">
      {/* Header + Simulation Trigger */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(242,242,238,0.08)] mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-blue-400 uppercase tracking-widest mb-1">
            <Activity className="w-4 h-4" />
            <span>LIVE SIMULATION // DUAL-ISP RECURSIVE FAILOVER</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] tracking-wide">
            {tx('INTERACTIVE PACKET REROUTING SIMULATOR', 'SIMULATOR REROUTING PAKET DUAL-ISP')}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleToggleIsp1}
          disabled={isSwitching}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer ${
            isp1Up
              ? 'bg-red-500/15 text-red-300 border border-red-500/40 hover:bg-red-500 hover:text-white'
              : 'bg-blue-500 text-[#050505] hover:bg-blue-400'
          } disabled:opacity-60`}
        >
          {isp1Up ? (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span>{tx('CUT ISP-1 FIBER LINK', 'PUTUSKAN LINK ISP-1')}</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-4 h-4" />
              <span>{tx('RESTORE ISP-1 PRIMARY', 'PULIHKAN ISP-1 UTAMA')}</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Topology Nodes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-6">
        {/* Left: Upstream ISPs */}
        <div className="lg:col-span-4 space-y-4">
          <div
            className={`p-4 rounded-lg border transition-all ${
              isp1Up
                ? 'bg-blue-500/10 border-blue-400/60'
                : 'bg-red-950/25 border-red-500/50 opacity-85'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-[#f2f2ee]">ISP-1 PRIMARY (FIBER)</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  isp1Up ? 'bg-blue-500/20 text-blue-300' : 'bg-red-500/20 text-red-300'
                }`}
              >
                {isp1Up ? 'LINK UP • 11ms' : 'LINK DOWN'}
              </span>
            </div>
            <p className="text-[11px] text-[#8a8a86]">Probe: 1.1.1.1 • Distance: 1</p>
          </div>

          <div
            className={`p-4 rounded-lg border transition-all ${
              activeRoute === 'ISP-2'
                ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_25px_rgba(34,211,238,0.2)]'
                : 'bg-[#111111] border-[rgba(242,242,238,0.1)]'
            }`}
          >
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-[#f2f2ee]">ISP-2 BACKUP WAN</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  activeRoute === 'ISP-2'
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'bg-[rgba(242,242,238,0.06)] text-[#8a8a86]'
                }`}
              >
                {activeRoute === 'ISP-2' ? 'ACTIVE TX/RX' : 'HOT STANDBY'}
              </span>
            </div>
            <p className="text-[11px] text-[#8a8a86]">Probe: 9.9.9.9 • Distance: 2</p>
          </div>
        </div>

        {/* Center: Core Router & Failover Metrics */}
        <div className="lg:col-span-4 p-5 bg-[#111111] border border-blue-500/30 rounded-lg text-center space-y-3">
          <Server className="w-7 h-7 text-blue-400 mx-auto" />
          <div>
            <span className="text-[10px] text-blue-400 uppercase tracking-widest block">
              MIKROTIK ROUTEROS CORE
            </span>
            <h4 className="text-base font-bold text-[#f2f2ee]">
              {isSwitching
                ? tx('CONVERGING ROUTE...', 'MENGALIHKAN RUTE...')
                : `${tx('ROUTING VIA', 'AKTIF LEWAT')} ${activeRoute}`}
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[rgba(242,242,238,0.08)] text-xs">
            <div>
              <span className="text-[10px] text-[#52524e] block">FAILOVER TIME</span>
              <span className="text-blue-400 font-bold tabular-nums">{failoverTimer.toFixed(2)}s</span>
            </div>
            <div>
              <span className="text-[10px] text-[#52524e] block">CAMPUS SLA</span>
              <span className="text-cyan-400 font-bold">
                {isSwitching ? 'PROBING' : '99.98% ONLINE'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Downstream Campus & Firewall */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-4 rounded-lg bg-[#111111] border border-[rgba(242,242,238,0.1)]">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1.5 font-bold text-[#f2f2ee]">
                <Shield className="w-3.5 h-3.5 text-blue-400" />
                QUEUE TREE + PCQ
              </span>
              <span className="text-blue-400 text-[10px]">ACTIVE</span>
            </div>
            <p className="text-[11px] text-[#8a8a86]">Fair per-client shaping • Zero packet drops</p>
          </div>

          <div className="p-4 rounded-lg bg-[#111111] border border-[rgba(242,242,238,0.1)]">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="flex items-center gap-1.5 font-bold text-[#f2f2ee]">
                <Wifi className="w-3.5 h-3.5 text-cyan-400" />
                CAMPUS WI-FI (320+ CLIENTS)
              </span>
              <span className="text-cyan-400 text-[10px]">CONNECTED</span>
            </div>
            <p className="text-[11px] text-[#8a8a86]">
              {activeRoute === 'ISP-1'
                ? 'Serving normal fiber load (100 Mbps)'
                : 'Sustained seamlessly via ISP-2 backup'}
            </p>
          </div>
        </div>
      </div>

      {/* Live RouterOS Syslog Terminal Feed */}
      <div className="p-4 bg-[#050505] border border-[rgba(242,242,238,0.08)] rounded-lg text-[11px] space-y-1.5">
        <div className="text-[10px] text-[#52524e] uppercase tracking-widest mb-2">
          ROUTEROS LIVE EVENT SYSLOG
        </div>
        {logs.map((log, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            <span className="text-[#52524e]">[{log.time}]</span>
            <span
              className={`font-bold ${
                log.level === 'WARN'
                  ? 'text-red-400'
                  : log.level === 'OK'
                  ? 'text-cyan-400'
                  : 'text-blue-400'
              }`}
            >
              {log.level}
            </span>
            <span className="text-[#cccccc]">{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
