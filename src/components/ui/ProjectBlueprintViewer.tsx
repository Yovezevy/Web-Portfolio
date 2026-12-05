import React, { useState } from 'react';
import { Cpu, Code2, Copy, Check, ArrowRight } from 'lucide-react';
import { projectBlueprints } from '../../data/blueprints';
import { useLanguage } from '../../context/LanguageContext';

interface ProjectBlueprintViewerProps {
  projectId: string;
}

export const ProjectBlueprintViewer: React.FC<ProjectBlueprintViewerProps> = ({ projectId }) => {
  const { tx } = useLanguage();
  const blueprint = projectBlueprints[projectId];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    blueprint?.nodes[0]?.id ?? ''
  );
  const [viewMode, setViewMode] = useState<'topology' | 'config'>('topology');
  const [copied, setCopied] = useState(false);

  if (!blueprint) return null;

  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) ?? blueprint.nodes[0];

  const handleCopyConfig = () => {
    navigator.clipboard.writeText(blueprint.configSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mb-16 p-6 md:p-10 bg-[#0a0a0a] border border-blue-500/25 rounded-lg font-mono">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[rgba(242,242,238,0.08)] mb-8">
        <div>
          <span className="text-[11px] text-blue-400 uppercase tracking-widest block mb-1 font-bold">
            INTERACTIVE ARCHITECTURE INSPECTOR
          </span>
          <h2 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] tracking-wide">
            {blueprint.topologyTitle}
          </h2>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('topology')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs uppercase tracking-wider border transition-colors ${
              viewMode === 'topology'
                ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                : 'bg-[#111111] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{tx('NODE DIAGRAM', 'DIAGRAM NODE')}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('config')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded text-xs uppercase tracking-wider border transition-colors ${
              viewMode === 'config'
                ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                : 'bg-[#111111] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{tx('SANITIZED CONFIG', 'KONFIGURASI CLI')}</span>
          </button>
        </div>
      </div>

      {viewMode === 'topology' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive Nodes */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <span className="text-[11px] text-[#52524e] uppercase tracking-wider mb-1">
              {tx('CLICK A NODE TO INSPECT ROUTING / LAYER ROLE:', 'KLIK NODE UNTUK MELIHAT DETAIL LAYER & IP:')}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {blueprint.nodes.map((node, index) => {
                const isSelected = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-4 rounded-lg border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-blue-500/15 border-blue-400 shadow-[0_0_24px_rgba(59,130,246,0.2)]'
                        : 'bg-[#111111] border-[rgba(242,242,238,0.08)] hover:border-[rgba(242,242,238,0.25)]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-2">
                      <span className={isSelected ? 'text-blue-300 font-bold' : 'text-[#52524e]'}>
                        NODE 0{index + 1}
                      </span>
                      <span className="text-blue-400">{node.ipOrMetric}</span>
                    </div>
                    <div className="text-sm font-bold text-[#f2f2ee] mb-1 flex items-center justify-between">
                      <span>{node.label}</span>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-blue-400 translate-x-0.5' : 'text-[#52524e]'}`} />
                    </div>
                    <div className="text-[11px] text-[#8a8a86]">{node.role}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Node Inspector Panel */}
          <div className="lg:col-span-5 p-6 bg-[#111111] border border-[rgba(242,242,238,0.1)] rounded-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[11px] mb-4 pb-3 border-b border-[rgba(242,242,238,0.08)]">
                <span className="text-blue-400 font-bold uppercase">{activeNode.label}</span>
                <span className="px-2 py-0.5 bg-blue-500/15 text-blue-300 rounded">
                  ACTIVE NODE
                </span>
              </div>
              <div className="space-y-3 text-xs mb-5">
                <div>
                  <span className="text-[10px] text-[#52524e] uppercase block">ROLE</span>
                  <span className="text-[#f2f2ee] font-semibold">{activeNode.role}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] text-[#52524e] uppercase block">SUBNET / METRIC</span>
                    <span className="text-blue-400">{activeNode.ipOrMetric}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#52524e] uppercase block">VLAN / LAYER</span>
                    <span className="text-[#cccccc]">{activeNode.vlanOrLayer}</span>
                  </div>
                </div>
              </div>
              <p className="font-sans text-xs sm:text-sm text-[#8a8a86] leading-relaxed">
                {tx(activeNode.detailsEn, activeNode.detailsId)}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#050505] border border-[rgba(242,242,238,0.12)] rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-[#111111] border-b border-[rgba(242,242,238,0.08)] flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="text-blue-400 font-bold">{blueprint.configSnippet.filename}</span>
              <span className="text-[#52524e] text-[11px]">{blueprint.configSnippet.language}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyConfig}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0a0a0a] border border-[rgba(242,242,238,0.15)] hover:border-blue-400 text-[#f2f2ee] rounded text-[11px] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-blue-400" />
                  <span>{tx('COPIED', 'TERSALIN')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{tx('COPY CONFIG', 'SALIN KONFIGURASI')}</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-5 overflow-x-auto text-xs text-blue-300 leading-relaxed font-mono">
            <code>{blueprint.configSnippet.code}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
