import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, Terminal, FolderGit2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { pathname } = useLocation();
  const { tx } = useLanguage();

  return (
    <div className="min-h-screen pt-36 pb-24 px-6 md:px-12 bg-[#050505] text-[#f2f2ee] font-mono flex items-center justify-center bg-grid">
      <div className="max-w-3xl w-full p-8 md:p-12 bg-[#0a0a0a]/95 border border-[rgba(242,242,238,0.14)] rounded-xl shadow-2xl">
        <div className="flex items-center gap-2 text-xs text-amber-400 uppercase tracking-widest mb-4 font-bold">
          <AlertTriangle className="w-4 h-4" />
          <span>ICMP TYPE 3 // 404 DESTINATION UNREACHABLE</span>
        </div>

        <h1 className="font-display font-light text-6xl sm:text-7xl md:text-8xl uppercase tracking-tight leading-[0.88] mb-4">
          TTL <span className="font-extrabold text-blue-400">EXCEEDED</span>
        </h1>

        <p className="font-sans text-sm sm:text-base text-[#8a8a86] leading-relaxed mb-8">
          {tx(
            'The requested route could not be resolved in the active portfolio routing table. Verify the path or return to a live network node below.',
            'Rute halaman yang Anda buka tidak ditemukan di tabel routing portfolio. Periksa kembali URL atau kembali ke node aktif di bawah ini.'
          )}
        </p>

        {/* Simulated Traceroute Timeout Diagnostics */}
        <div className="p-5 bg-[#050505] border border-[rgba(242,242,238,0.08)] rounded-lg text-xs space-y-1.5 mb-8">
          <p className="text-[#52524e] uppercase tracking-widest text-[10px] mb-2">
            TRACEROUTE DIAGNOSTIC LOG
          </p>
          <p className="text-[#8a8a86]">
            $ curl -I <span className="text-blue-400">{pathname}</span>
          </p>
          <p className="text-[#8a8a86]"> 1  edge-gateway.vercel.app (10.0.0.1)  0.84 ms</p>
          <p className="text-[#8a8a86]"> 2  router-core.its.surabaya (172.16.0.1)  4.12 ms</p>
          <p className="text-rose-400 font-bold">
            {' '}3  * * * Request timed out — HTTP 404 NO_ROUTE_FOUND
          </p>
        </div>

        {/* Recovery Actions */}
        <div className="flex flex-wrap gap-3 text-xs">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#f2f2ee] text-[#050505] hover:bg-blue-400 font-bold uppercase tracking-wider rounded transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{tx('RETURN TO OVERVIEW', 'KEMBALI KE BERANDA')}</span>
          </Link>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(242,242,238,0.18)] hover:border-blue-400 text-[#f2f2ee] hover:text-blue-300 uppercase tracking-wider rounded transition-colors"
          >
            <FolderGit2 className="w-4 h-4 text-blue-400" />
            <span>{tx('PROJECT ARCHIVE', 'ARSIP PROYEK')}</span>
          </Link>

          <Link
            to="/lab"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[rgba(242,242,238,0.18)] hover:border-blue-400 text-[#f2f2ee] hover:text-blue-300 uppercase tracking-wider rounded transition-colors"
          >
            <Terminal className="w-4 h-4 text-blue-400" />
            <span>{tx('OPEN THE LAB', 'BUKA LAB')}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
