import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { LanguageProvider } from './context/LanguageContext';
import { SoundProvider } from './context/SoundContext';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { Preloader } from './components/layout/Preloader';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { TerminalModal } from './components/ui/TerminalModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { FloatingBackToTop } from './components/ui/FloatingBackToTop';
import { AssistantPill } from './components/ui/AssistantPill';
import { useDynamicTabTitle } from './hooks/useDynamicTabTitle';
import { HomePage } from './pages/HomePage';

// Lazy-loaded routes for optimal initial bundle size & fast first load
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const LabPage = lazy(() =>
  import('./pages/LabPage').then((m) => ({ default: m.LabPage }))
);
const NotesPage = lazy(() =>
  import('./pages/NotesPage').then((m) => ({ default: m.NotesPage }))
);
const CvPage = lazy(() =>
  import('./pages/CvPage').then((m) => ({ default: m.CvPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const RouteLoadingFallback: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#050505] font-mono text-xs text-blue-400 tracking-widest uppercase">
    LOADING MODULE // NET//DEV...
  </div>
);

export const App: React.FC = () => {
  useDynamicTabTitle();
  const [loading, setLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [terminalMode, setTerminalMode] = useState<'assistant' | 'cli'>('assistant');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const openAssistant = () => {
    setTerminalMode('assistant');
    setTerminalOpen(true);
  };

  const openCli = () => {
    setTerminalMode('cli');
    setTerminalOpen(true);
  };

  // Global Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <LanguageProvider>
      <SoundProvider>
        <BrowserRouter>
          <ScrollToTop />
          <CustomCursor />
          {loading && <Preloader onComplete={() => setLoading(false)} />}

          <SmoothScroll>
            <div className="grain-overlay" aria-hidden="true" />
            <div className="min-h-screen bg-[#050505] text-[#f2f2ee] selection:bg-[#f2f2ee] selection:text-[#050505] relative overflow-hidden flex flex-col justify-between">
              <Navbar
                onOpenTerminal={openCli}
                onOpenCommandPalette={() => setCommandPaletteOpen(true)}
              />

              <main className="flex-1">
                <Suspense fallback={<RouteLoadingFallback />}>
                  <Routes>
                    <Route
                      path="/"
                      element={<HomePage onOpenTerminal={openCli} />}
                    />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/project/:id" element={<ProjectDetailPage />} />
                    <Route
                      path="/lab"
                      element={<LabPage onOpenTerminal={openCli} />}
                    />
                    <Route path="/notes" element={<NotesPage />} />
                    <Route path="/cv" element={<CvPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </main>

              <Footer />

              {/* Interactive Assistant & Bash CLI + CTF Modal */}
              <TerminalModal
                isOpen={terminalOpen}
                initialMode={terminalMode}
                onClose={() => setTerminalOpen(false)}
              />

              {/* Command Palette (Ctrl+K) */}
              <CommandPalette
                isOpen={commandPaletteOpen}
                onClose={() => setCommandPaletteOpen(false)}
                onOpenTerminal={openCli}
              />

              {/* Floating Back To Top Button [↑] */}
              <FloatingBackToTop />

              {/* Floating [MI] ASSISTANT Pill */}
              <AssistantPill onOpenTerminal={openAssistant} />

              {/* Vercel Web Analytics & Speed Insights */}
              <Analytics />
              <SpeedInsights />
            </div>
          </SmoothScroll>
        </BrowserRouter>
      </SoundProvider>
    </LanguageProvider>
  );
};

export default App;
