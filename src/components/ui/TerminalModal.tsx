import React, { useState, useRef, useEffect } from 'react';
import { X, Terminal as TerminalIcon, Maximize2, Minimize2, MessageSquare, Send, Flag } from 'lucide-react';
import { profileData } from '../../data/profile';
import { projectsData } from '../../data/projects';
import { skillsData } from '../../data/skills';
import { booksData } from '../../data/books';
import { notesData } from '../../data/notes';
import { useLanguage } from '../../context/LanguageContext';
import { useSound } from '../../context/SoundContext';

interface TerminalModalProps {
  isOpen: boolean;
  initialMode?: 'assistant' | 'cli';
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

interface ChatMessage {
  sender: 'assistant' | 'user';
  text: string;
}

const CTF_HEX_PAYLOAD = '4954537b6267705f736563757265645f323032367d';
const CTF_FLAG = 'ITS{bgp_secured_2026}';

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  initialMode = 'assistant',
  onClose,
}) => {
  const { tx, lang } = useLanguage();
  const { playTerminalKey, playSuccess } = useSound();

  const [modeOverride, setModeOverride] = useState<'assistant' | 'cli' | null>(null);
  const mode = modeOverride ?? initialMode;
  const setMode = setModeOverride;
  const [inputVal, setInputVal] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [ctfSolved, setCtfSolved] = useState(false);

  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'sysinfo',
      output: (
        <div className="text-blue-400 space-y-1">
          <p>NET_DEV OS [Version 6.1.0-hardened • ITS Node]</p>
          <p>
            System Online. Type <span className="text-white font-bold">&apos;help&apos;</span> or try{' '}
            <span className="text-cyan-400 font-bold">&apos;ctf&apos;</span> for a hidden network forensics challenge!
          </p>
        </div>
      ),
    },
  ]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text:
        lang === 'id'
          ? 'Halo! Saya asisten Muhammad Ihsan Malarangeng. Tanyakan apa saja tentang sertifikasi (CCNA/MTCRE/Fortinet), 5 buku teknis, pengalaman kerja, atau cara merekrut Ihsan.'
          : 'Hi! I am Muhammad Ihsan’s portfolio assistant. Ask me anything about his certifications (CCNA/MTCRE/Fortinet), 5 published books, work history, or availability.',
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        if (mode === 'cli') inputRef.current?.focus();
        else chatInputRef.current?.focus();
      }, 80);
    }
  }, [isOpen, mode]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, messages]);

  if (!isOpen) return null;

  const answerAssistantQuery = (raw: string): string => {
    const q = raw.toLowerCase();
    if (q.includes('cert') || q.includes('sertif') || q.includes('ccna') || q.includes('mikrotik') || q.includes('fortinet')) {
      return tx(
        'Ihsan holds 7 verified certifications: Cisco CCNA (#478915238), MikroTik MTCRE (#2302RE3845) & MTCNA (#2404NA1557), Fortinet FCA (#2338830402MI), Fortinet FCF (#9586998811MI), and Fortinet NSE 1 & 2.',
        'Ihsan memiliki 7 sertifikasi aktif: Cisco CCNA (#478915238), MikroTik MTCRE (#2302RE3845) & MTCNA (#2404NA1557), Fortinet FCA (#2338830402MI), Fortinet FCF (#9586998811MI), dan NSE 1 & 2.'
      );
    }
    if (q.includes('book') || q.includes('buku') || q.includes('author')) {
      return tx(
        'Ihsan authored 5 technical textbooks totaling 772 pages: Path Of Cisco CCNP (254p), Path Of MikroTik MTCNA (199p), Amazon With Saturn AWS (125p), Path Of Cisco CCNA (117p), and Path Of MikroTik MTCRE (77p).',
        'Ihsan telah menerbitkan 5 buku teknis berjumlah total 772 halaman: Path Of Cisco CCNP (254 hal), MikroTik MTCNA (199 hal), AWS Cloud (125 hal), Cisco CCNA (117 hal), dan MikroTik MTCRE (77 hal).'
      );
    }
    if (q.includes('hire') || q.includes('why') || q.includes('kelebihan') || q.includes('rekrut')) {
      return tx(
        'Combining Computer Engineering @ ITS, enterprise FortiGate & Wazuh SIEM internship experience, Dual-ISP campus deployments (<2.5s failover), and 500+ students mentored, Ihsan brings both hands-on ops speed and clear technical communication.',
        'Menggabungkan Teknik Komputer ITS, pengalaman magang FortiGate & Wazuh SIEM, implementasi jaringan Dual-ISP (<2.5 detik failover), serta pengalaman mengajar 500+ peserta—Ihsan siap langsung berkontribusi secara operasional maupun dokumentasi.'
      );
    }
    if (q.includes('padinadi') || q.includes('seo') || q.includes('cwv') || q.includes('optimization') || q.includes('lighthouse') || q.includes('sentry') || q.includes('cloud run')) {
      return tx(
        'At Padinadi (AERP DevSprint), Ihsan cut initial JS bundle by -78.4% (369.2 KB -> 79.82 KB gzip), lifted Lighthouse SEO (50->100) and A11y (82->100) with 87/100 Performance & 0ms TBT, tuned Nginx caching on Cloud Run, and chaos-hardened the Express/PostgreSQL API across 7 failure modes with Sentry v11 PII scrubbing (13/13 Playwright & 30/30 Jest passing).',
        'Di Padinadi (AERP DevSprint), Ihsan memangkas initial JS bundle -78,4% (369,2 KB -> 79,82 KB gzip), menaikkan Lighthouse SEO (50->100) & Aksesibilitas (82->100) dengan Perf 87/100 & 0ms TBT, mengoptimalkan cache Nginx di Cloud Run, serta memperkuat API Express/PostgreSQL pada 7 skenario chaos + Sentry v11 PII scrubbing (13/13 Playwright & 30/30 Jest lulus).'
      );
    }
    if (q.includes('project') || q.includes('proyek') || q.includes('lomba') || q.includes('ctf')) {
      return tx(
        'Key highlights: Padinadi AERP SEO & Web Optimization (-78.4% JS bundle, 100/100 SEO/A11y, chaos-tested API), An-Nahl Dual-ISP Failover + PCQ QoS (99.98% SLA), PT Adhi Tekno FortiGate + Wazuh SIEM pipeline, and Rank 6 Compfest CTF UI.',
        'Sorotan utama: Optimasi SEO & Web Padinadi AERP (-78,4% bundle JS, SEO/A11y 100/100, API teruji chaos), Infrastruktur Dual-ISP + PCQ QoS (SLA 99,98%), FortiGate + Wazuh SIEM di PT Adhi Tekno Solusindo, serta Rank 6 Compfest CTF UI.'
      );
    }
    if (q.includes('contact') || q.includes('hubungi') || q.includes('email') || q.includes('wa') || q.includes('linkedin')) {
      return tx(
        `Reach Ihsan directly via email (${profileData.email}), LinkedIn (linkedin.com/in/muhammad-ihsan-malarangeng-956419248), or WhatsApp (+62 822-5517-6697) inside the Contact section!`,
        `Hubungi Ihsan langsung lewat email (${profileData.email}), LinkedIn (linkedin.com/in/muhammad-ihsan-malarangeng-956419248), atau WhatsApp (+62 822-5517-6697) di bagian Kontak!`
      );
    }
    return tx(
      'Great question! You can explore Ihsan’s 5 books, interactive Failover Simulator (/lab), Engineering Notes (/notes), and printable ATS Resume (/cv). Want details on certifications, projects, or contact?',
      'Pertanyaan menarik! Anda bisa melihat 5 buku teknis, Simulator Failover (/lab), Catatan Engineering (/notes), dan CV ATS (/cv). Mau tanya soal sertifikasi, proyek, atau kontak?'
    );
  };

  const handleAssistantSend = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    playTerminalKey();
    const reply = answerAssistantQuery(clean);
    setMessages((prev) => [
      ...prev,
      { sender: 'user', text: clean },
      { sender: 'assistant', text: reply },
    ]);
    setChatInput('');
  };

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    const lower = trimmed.toLowerCase();
    let response: React.ReactNode = null;

    if (!trimmed) return;

    if (lower === 'help') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p className="text-white font-semibold">AVAILABLE NETWORK COMMANDS:</p>
          <p><span className="text-blue-400 font-bold">status</span>       - System telemetry &amp; active interfaces</p>
          <p><span className="text-blue-400 font-bold">ping [host]</span>  - Send simulated ICMP echo packets</p>
          <p><span className="text-blue-400 font-bold">traceroute</span>   - Trace routing hops to gateway</p>
          <p><span className="text-blue-400 font-bold">skills</span>       - Technical protocols &amp; code runtimes</p>
          <p><span className="text-blue-400 font-bold">projects</span>     - Featured infrastructure work</p>
          <p><span className="text-blue-400 font-bold">books</span>        - List all 5 published textbooks (772p)</p>
          <p><span className="text-blue-400 font-bold">notes</span>        - Recent RFC notes &amp; CTF writeups</p>
          <p><span className="text-cyan-400 font-bold">ctf</span>          - Launch hidden Packet Forensics CTF challenge</p>
          <p><span className="text-blue-400 font-bold">clear / exit</span> - Clear output or close session</p>
        </div>
      );
    } else if (lower === 'clear') {
      setHistory([]);
      return;
    } else if (lower === 'exit') {
      onClose();
      return;
    } else if (lower === 'status') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p className="text-white">--- SYSTEM INTERFACE TELEMETRY ---</p>
          <p>HOST: <span className="text-blue-400">{profileData.name}</span></p>
          <p>ROLE: <span className="text-blue-400">{profileData.role}</span></p>
          <p>AVAILABILITY: <span className="text-cyan-400">{profileData.availability}</span></p>
          <p>INTERFACES: eth0 (Dual-WAN BGP/OSPF), wg0 (WireGuard), br0 (Campus LAN)</p>
        </div>
      );
    } else if (lower.startsWith('ping')) {
      const target = trimmed.split(' ')[1] || '1.1.1.1';
      response = (
        <div className="space-y-0.5 text-[#8a8a86]">
          <p>PING {target} (56 data bytes):</p>
          <p>64 bytes from {target}: icmp_seq=1 ttl=118 time=10.9 ms</p>
          <p>64 bytes from {target}: icmp_seq=2 ttl=118 time=11.4 ms</p>
          <p>64 bytes from {target}: icmp_seq=3 ttl=118 time=11.1 ms</p>
          <p className="text-blue-400 font-bold pt-1">--- {target} ping statistics: 3 transmitted, 0% packet loss ---</p>
        </div>
      );
    } else if (lower.startsWith('traceroute')) {
      response = (
        <div className="space-y-0.5 text-[#8a8a86]">
          <p>traceroute to 1.1.1.1, 30 hops max</p>
          <p> 1  10.10.0.1 (mikrotik-core.its)  0.642 ms</p>
          <p> 2  103.10.10.1 (fiber-isp1.transit)  2.114 ms</p>
          <p> 3  1.1.1.1 (one.one.one.one)  10.812 ms</p>
          <p className="text-cyan-400 pt-1">Route optimal.</p>
        </div>
      );
    } else if (lower === 'skills') {
      response = (
        <div className="space-y-2 text-[#8a8a86]">
          {skillsData.map((cat) => (
            <div key={cat.title}>
              <p className="text-white font-bold">{cat.title}:</p>
              <p className="text-xs pl-2">{cat.skills.map((s) => s.name).join(' • ')}</p>
            </div>
          ))}
        </div>
      );
    } else if (lower === 'projects') {
      response = (
        <div className="space-y-1.5 text-[#8a8a86]">
          {projectsData.map((p) => (
            <p key={p.id}>
              <span className="text-blue-400 font-semibold">{p.year}</span> — <span className="text-white">{p.title}</span>
            </p>
          ))}
        </div>
      );
    } else if (lower === 'books') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p className="text-white font-bold">5 PUBLISHED TEXTBOOKS (772 PAGES):</p>
          {booksData.map((b) => (
            <p key={b.id}>
              • <span className="text-blue-400">{b.title}</span> ({b.pages} pages, {b.date})
            </p>
          ))}
        </div>
      );
    } else if (lower === 'notes') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p className="text-white font-bold">LATEST ENGINEERING NOTES (/notes):</p>
          {notesData.map((n) => (
            <p key={n.id}>
              [{n.category}] <span className="text-blue-400">{n.titleEn}</span>
            </p>
          ))}
        </div>
      );
    } else if (lower === 'whoami') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p className="text-white font-semibold">{profileData.name} — {profileData.role}</p>
          <p>{profileData.bio[0]}</p>
        </div>
      );
    } else if (lower === 'contact') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p>EMAIL: <span className="text-blue-400">{profileData.email}</span></p>
          <p>WHATSAPP: <span className="text-blue-400">+62 822-5517-6697</span></p>
          <p>LINKEDIN: <span className="text-blue-400">linkedin.com/in/muhammad-ihsan-malarangeng-956419248</span></p>
          <p>GITHUB: <span className="text-blue-400">github.com/Yovezevy</span></p>
        </div>
      );
    } else if (lower === 'ctf') {
      response = (
        <div className="space-y-1.5 text-cyan-300 border border-cyan-500/30 bg-cyan-500/5 p-3 rounded">
          <p className="font-bold flex items-center gap-1.5">
            <Flag className="w-3.5 h-3.5" /> MINI CTF: COMPFEST FORENSICS SANDBOX
          </p>
          <p className="text-[#cccccc]">
            An anomalous packet dump was captured on eth0. Follow standard triage:
          </p>
          <p className="text-[#8a8a86]">1. Run <code className="text-white">ls</code> to inspect captured files</p>
          <p className="text-[#8a8a86]">2. Run <code className="text-white">cat bgp_alert.pcap</code></p>
          <p className="text-[#8a8a86]">3. Run <code className="text-white">decode &lt;hex_payload&gt;</code> then <code className="text-white">submit &lt;FLAG&gt;</code></p>
        </div>
      );
    } else if (lower === 'ls') {
      response = (
        <div className="flex flex-wrap gap-4 text-blue-300">
          <span>bgp_alert.pcap</span>
          <span>router_config.rsc</span>
          <span className="text-[#8a8a86]">README_NOC.txt</span>
        </div>
      );
    } else if (lower === 'cat bgp_alert.pcap') {
      response = (
        <div className="space-y-1 text-[#8a8a86]">
          <p>[00:14:02] SRC=10.240.0.1 DST=10.10.0.1 PROTO=ICMP TYPE=8 DATA_HEX:</p>
          <p className="text-cyan-400 font-bold break-all">{CTF_HEX_PAYLOAD}</p>
          <p className="text-[11px] text-[#52524e]">Hint: decode {CTF_HEX_PAYLOAD}</p>
        </div>
      );
    } else if (lower === 'cat readme_noc.txt') {
      response = <p className="text-[#8a8a86]">Inspect suspicious ICMP hex frames inside bgp_alert.pcap.</p>;
    } else if (lower.startsWith('decode ')) {
      const hex = trimmed.slice(7).trim();
      if (hex.toLowerCase() === CTF_HEX_PAYLOAD) {
        response = (
          <div className="space-y-1">
            <p className="text-cyan-400">DECODED ASCII PAYLOAD: <strong className="text-white">{CTF_FLAG}</strong></p>
            <p className="text-[#8a8a86]">Now run: <code className="text-blue-400">submit {CTF_FLAG}</code></p>
          </div>
        );
      } else {
        response = <p className="text-amber-400">Unknown hex stream. Check <code className="text-white">cat bgp_alert.pcap</code>.</p>;
      }
    } else if (lower.startsWith('submit ')) {
      const guess = trimmed.slice(7).trim();
      if (guess === CTF_FLAG) {
        setCtfSolved(true);
        playSuccess();
        response = (
          <div className="p-3 bg-blue-500/15 border border-blue-400 rounded text-blue-200 space-y-1">
            <p className="font-bold text-white">[✓] FLAG ACCEPTED! CHALLENGE CLEARED.</p>
            <p>Badge unlocked: COMPFEST SANDBOX PACKET HUNTER — GGWP!</p>
          </div>
        );
      } else {
        response = <p className="text-rose-400">Incorrect flag. Format: ITS&#123;...&#125;</p>;
      }
    } else {
      response = (
        <p className="text-rose-400">
          bash: command not found: {trimmed}. Type <span className="text-white underline">&apos;help&apos;</span>.
        </p>
      );
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
    setInputVal('');
  };

  const quickChips =
    lang === 'id'
      ? ['Apa sertifikasi Ihsan?', 'Ceritakan 5 buku teknis', 'Kenapa rekrut Ihsan?', 'Cara hubungi?']
      : ['Certifications?', 'Tell me about the 5 books', 'Why hire Ihsan?', 'How to contact?'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className={`bg-[#0a0a0a] border border-[rgba(242,242,238,0.2)] rounded-lg shadow-2xl flex flex-col font-mono text-sm overflow-hidden transition-all duration-300 ${
          isExpanded ? 'w-full h-full max-w-none max-h-none' : 'w-full max-w-3xl h-[580px]'
        }`}
      >
        {/* Title Bar with Mode Switcher Tabs */}
        <div className="bg-[#141414] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(242,242,238,0.1)] select-none">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('assistant')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                mode === 'assistant'
                  ? 'bg-blue-400 text-[#050505]'
                  : 'text-[#8a8a86] hover:text-[#f2f2ee]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>QUICK-ASK ASSISTANT</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('cli')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                mode === 'cli'
                  ? 'bg-blue-400 text-[#050505]'
                  : 'text-[#8a8a86] hover:text-[#f2f2ee]'
              }`}
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>BASH CLI &amp; CTF</span>
            </button>
            {ctfSolved && (
              <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded text-[10px]">
                CTF CLEARED
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[#8a8a86] hover:text-[#f2f2ee] p-1"
              title={isExpanded ? 'Minimize' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setModeOverride(null);
                onClose();
              }}
              className="text-[#8a8a86] hover:text-rose-400 p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mode === 'assistant' ? (
          /* Quick-Ask Recruiter & Visitor Assistant */
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-lg leading-relaxed font-sans text-xs sm:text-sm ${
                      m.sender === 'user'
                        ? 'bg-blue-500/20 border border-blue-400/40 text-[#f2f2ee]'
                        : 'bg-[#121212] border border-[rgba(242,242,238,0.1)] text-[#cccccc]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Suggested Prompt Chips */}
            <div className="px-4 py-2.5 border-t border-[rgba(242,242,238,0.06)] flex flex-wrap gap-2 bg-[#080808]">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleAssistantSend(chip)}
                  className="px-2.5 py-1 rounded bg-[#111111] border border-[rgba(242,242,238,0.12)] hover:border-blue-400 text-[11px] text-[#8a8a86] hover:text-[#f2f2ee] transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Chat Input with IME composition safety */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAssistantSend(chatInput);
              }}
              className="p-3 bg-[#111111] border-t border-[rgba(242,242,238,0.1)] flex items-center gap-2"
            >
              <input
                ref={chatInputRef}
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                    e.preventDefault();
                  }
                }}
                placeholder={tx('Ask about CCNA, 5 books, CTF, or hiring...', 'Tanya soal CCNA, 5 buku, CTF, atau rekrutmen...')}
                className="flex-1 bg-[#070707] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2 text-xs text-[#f2f2ee] outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-400 text-[#050505] hover:bg-blue-300 font-bold text-xs rounded inline-flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ASK</span>
              </button>
            </form>
          </div>
        ) : (
          /* Terminal CLI & CTF Body */
          <div
            className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4 text-xs md:text-sm"
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#8a8a86]">
                  <span className="text-blue-400 font-bold">user@net-dev:~$</span>
                  <span className="text-[#f2f2ee]">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCommand(inputVal);
              }}
              className="flex items-center gap-2 pt-1"
            >
              <span className="text-blue-400 font-bold shrink-0">user@net-dev:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => {
                  playTerminalKey();
                  setInputVal(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                    e.preventDefault();
                  }
                }}
                className="flex-1 bg-transparent border-none outline-none text-[#f2f2ee] font-mono focus:ring-0 p-0 text-xs md:text-sm"
                spellCheck={false}
                autoComplete="off"
              />
            </form>
            <div ref={bottomRef} />
          </div>
        )}

        {/* Footer Status Bar */}
        <div className="bg-[#111111] px-4 py-1.5 border-t border-[rgba(242,242,238,0.06)] flex justify-between text-[11px] text-[#52524e] font-mono">
          <span>MODE: {mode === 'assistant' ? 'REC_ASSISTANT' : 'PORT 22 // SSH_CTF'}</span>
          <span>UTF-8 // ITS SURABAYA NODE</span>
        </div>
      </div>
    </div>
  );
};
