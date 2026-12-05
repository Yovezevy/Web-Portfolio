import React, { useState, useId } from 'react';
import { Terminal, Copy, Check, Download } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

type GeneratorTemplate = 'failover' | 'pcq' | 'cisco-ospf';

export const NetworkConfigGenerator: React.FC = () => {
  const { tx } = useLanguage();
  const [template, setTemplate] = useState<GeneratorTemplate>('failover');
  const [isp1Gw, setIsp1Gw] = useState('103.10.10.1');
  const [isp2Gw, setIsp2Gw] = useState('180.20.20.1');
  const [lanSubnet, setLanSubnet] = useState('192.168.10.0/24');
  const [downMbps, setDownMbps] = useState('100');
  const [ospfArea, setOspfArea] = useState('0');
  const [vlanId, setVlanId] = useState('10');
  const [copied, setCopied] = useState(false);

  const gw1Id = useId();
  const gw2Id = useId();
  const lanId = useId();
  const bwId = useId();
  const areaId = useId();
  const vlanFieldId = useId();

  const buildConfig = (): { filename: string; code: string } => {
    const cleanGw1 = isp1Gw.trim() || '103.10.10.1';
    const cleanGw2 = isp2Gw.trim() || '180.20.20.1';
    const cleanLan = lanSubnet.trim() || '192.168.10.0/24';
    const cleanBw = Math.max(10, Number(downMbps) || 100);
    const cleanArea = ospfArea.trim() || '0';
    const cleanVlan = vlanId.trim() || '10';

    if (template === 'failover') {
      return {
        filename: 'mikrotik-recursive-failover.rsc',
        code: `# MikroTik RouterOS v7 Recursive Dual-ISP Failover
/ip route
add dst-address=1.1.1.1/32 gateway=${cleanGw1} scope=10 comment="ISP1_Probe"
add dst-address=9.9.9.9/32 gateway=${cleanGw2} scope=10 comment="ISP2_Probe"
add dst-address=0.0.0.0/0 gateway=1.1.1.1 target-scope=11 distance=1 check-gateway=ping comment="PRIMARY_ISP1"
add dst-address=0.0.0.0/0 gateway=9.9.9.9 target-scope=11 distance=2 check-gateway=ping comment="BACKUP_ISP2"

/ip firewall nat
add chain=srcnat src-address=${cleanLan} out-interface-list=WAN action=masquerade comment="NAT_CAMPUS_LAN"`,
      };
    }

    if (template === 'pcq') {
      const perClientRate = Math.max(2, Math.floor(cleanBw / 10));
      return {
        filename: 'mikrotik-queue-tree-pcq.rsc',
        code: `# MikroTik Queue Tree + Fair-Share PCQ Shaper (${cleanBw}M Max)
/ip firewall mangle
add chain=forward src-address=${cleanLan} action=mark-connection new-connection-mark=lan_conn passthrough=yes
add chain=forward connection-mark=lan_conn action=mark-packet new-packet-mark=lan_pkt passthrough=no

/queue type
add name=PCQ_DOWN kind=pcq pcq-classifier=dst-address pcq-rate=${perClientRate}M
add name=PCQ_UP kind=pcq pcq-classifier=src-address pcq-rate=${Math.max(1, Math.floor(perClientRate / 2))}M

/queue tree
add name=TOTAL_DOWNLOAD parent=ether2-LAN packet-mark=lan_pkt queue=PCQ_DOWN max-limit=${cleanBw}M`,
      };
    }

    return {
      filename: `cisco-ospf-vlan${cleanVlan}.cfg`,
      code: `! Cisco IOS Multi-Layer VLAN ${cleanVlan} + OSPF Area ${cleanArea}
vlan ${cleanVlan}
 name CORP_DATA_VLAN${cleanVlan}
!
interface GigabitEthernet0/1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan ${cleanVlan}
!
interface Vlan${cleanVlan}
 description SVI Gateway for ${cleanLan}
 ip address ${cleanLan.split('/')[0].replace(/\.\d+$/, '.1')} 255.255.255.0
 ip ospf 1 area ${cleanArea}
 no shutdown
!
router ospf 1
 router-id 10.255.0.${cleanVlan}
 passive-interface Vlan${cleanVlan}`,
    };
  };

  const generated = buildConfig();

  const handleCopy = () => {
    navigator.clipboard.writeText(generated.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    const blob = new Blob([generated.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = generated.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 md:p-8 bg-[#0a0a0a] border border-[rgba(242,242,238,0.12)] rounded-lg font-mono">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[rgba(242,242,238,0.08)] mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-blue-400 uppercase tracking-widest mb-1">
            <Terminal className="w-4 h-4" />
            <span>CLI SCRIPT GENERATOR // ROUTEROS &amp; CISCO IOS</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl text-[#f2f2ee] tracking-wide">
            {tx('INSTANT NETWORK CONFIG BUILDER', 'GENERATOR SCRIPT MIKROTIK & CISCO')}
          </h3>
        </div>

        {/* Template Selector */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'failover' as const, label: 'MikroTik Failover' },
            { id: 'pcq' as const, label: 'Queue Tree PCQ' },
            { id: 'cisco-ospf' as const, label: 'Cisco IOS OSPF+VLAN' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTemplate(tab.id)}
              className={`px-3 py-1.5 rounded text-xs border transition-colors ${
                template === tab.id
                  ? 'bg-blue-400 text-[#050505] border-blue-400 font-bold'
                  : 'bg-[#111111] text-[#8a8a86] border-[rgba(242,242,238,0.12)] hover:text-[#f2f2ee]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs + Live Code Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4 text-xs">
          <div>
            <label htmlFor={lanId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
              LAN SUBNET (CIDR)
            </label>
            <input
              id={lanId}
              type="text"
              value={lanSubnet}
              onChange={(e) => setLanSubnet(e.target.value)}
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
            />
          </div>

          {template === 'failover' && (
            <>
              <div>
                <label htmlFor={gw1Id} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                  ISP-1 GATEWAY IP
                </label>
                <input
                  id={gw1Id}
                  type="text"
                  value={isp1Gw}
                  onChange={(e) => setIsp1Gw(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
                />
              </div>
              <div>
                <label htmlFor={gw2Id} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                  ISP-2 BACKUP GATEWAY IP
                </label>
                <input
                  id={gw2Id}
                  type="text"
                  value={isp2Gw}
                  onChange={(e) => setIsp2Gw(e.target.value)}
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
                />
              </div>
            </>
          )}

          {template === 'pcq' && (
            <div>
              <label htmlFor={bwId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                TOTAL BANDWIDTH LIMIT (MBPS)
              </label>
              <input
                id={bwId}
                type="text"
                inputMode="numeric"
                value={downMbps}
                onChange={(e) => setDownMbps(e.target.value)}
                className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
              />
            </div>
          )}

          {template === 'cisco-ospf' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor={vlanFieldId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                  VLAN ID
                </label>
                <input
                  id={vlanFieldId}
                  type="text"
                  inputMode="numeric"
                  value={vlanId}
                  onChange={(e) => setVlanId(e.target.value)}
                  className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
                />
              </div>
              <div>
                <label htmlFor={areaId} className="text-[11px] text-[#8a8a86] uppercase block mb-1.5">
                  OSPF AREA
                </label>
                <input
                  id={areaId}
                  type="text"
                  inputMode="numeric"
                  value={ospfArea}
                  onChange={(e) => setOspfArea(e.target.value)}
                  className="w-full bg-[#111111] border border-[rgba(242,242,238,0.12)] focus:border-blue-400 rounded px-3.5 py-2.5 text-[#f2f2ee] outline-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-[#050505] border border-[rgba(242,242,238,0.12)] rounded-lg overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-[#111111] border-b border-[rgba(242,242,238,0.08)] flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-blue-400 font-bold">{generated.filename}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0a0a0a] border border-[rgba(242,242,238,0.15)] hover:border-blue-400 text-[#f2f2ee] rounded text-[11px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? tx('COPIED', 'TERSALIN') : tx('COPY', 'SALIN')}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500 text-[#050505] hover:bg-blue-400 font-bold rounded text-[11px]"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{tx('EXPORT', 'UNDUH')}</span>
              </button>
            </div>
          </div>
          <pre className="p-4 overflow-x-auto text-xs text-blue-300 leading-relaxed flex-1">
            <code>{generated.code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
