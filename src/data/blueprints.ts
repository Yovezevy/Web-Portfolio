export interface BlueprintNode {
  id: string;
  label: string;
  role: string;
  ipOrMetric: string;
  vlanOrLayer: string;
  detailsEn: string;
  detailsId: string;
}

export interface ProjectBlueprint {
  topologyTitle: string;
  nodes: BlueprintNode[];
  configSnippet: {
    filename: string;
    language: string;
    code: string;
  };
}

export const projectBlueprints: Record<string, ProjectBlueprint> = {
  'padinadi-seo-web-optimization': {
    topologyTitle: 'PADINADI AERP — EDGE CACHING, CODE SPLITTING & API RELIABILITY PIPELINE',
    nodes: [
      {
        id: 'nginx-edge',
        label: 'NGINX_EDGE_CACHE',
        role: 'Gzip Compression, Security Headers & Cache Tiers',
        ipOrMetric: 'index.html no-cache • /assets/ 1y',
        vlanOrLayer: 'Edge HTTP / Cloud Run',
        detailsEn: 'Serves index.html with no-cache, enforces 1-year immutable caching on Vite hashed chunks, enables gzip_proxied any, and injects X-Robots-Tag: noindex on staging.',
        detailsId: 'Melayani index.html no-cache, cache immutable 1 tahun untuk chunk Vite, mengaktifkan gzip_proxied any, dan memasang header X-Robots-Tag: noindex pada staging.',
      },
      {
        id: 'vite-frontend',
        label: 'VITE_SPLIT_FRONTEND',
        role: '35+ Lazy Routes + On-Demand jsPDF & Maps',
        ipOrMetric: '79.82 KB Gzip (-78.4%)',
        vlanOrLayer: 'Presentation Tier • LCP/CLS',
        detailsEn: 'Isolates vendor-pdf and vendor-maps from initial load, wraps routes with lazyWithRetry + ChunkErrorBoundary, and locks 16.55 KB WebP Retina logo dimensions (CLS 0.0004).',
        detailsId: 'Memisahkan vendor-pdf dan vendor-maps dari initial load, melindungi rute dengan lazyWithRetry + ChunkErrorBoundary, serta mengunci dimensi logo WebP 16,55 KB (CLS 0,0004).',
      },
      {
        id: 'express-api',
        label: 'EXPRESS_PG_API',
        role: 'Bounded Retries, /ready Probe & SIGTERM Drain',
        ipOrMetric: '7 Chaos Modes • 0 Crashes',
        vlanOrLayer: 'API Tier • Express 4 + PG 15',
        detailsEn: 'Separates /health liveness (200) from DB-aware /ready (503), drains in-flight SQL during SIGTERM shutdown (<8.5s), and enforces Joi fail-fast env validation at boot.',
        detailsId: 'Memisahkan /health (200) dari /ready berbasis DB (503), menuntaskan SQL in-flight saat SIGTERM (<8,5 detik), dan menjalankan validasi konfigurasi Joi fail-fast saat boot.',
      },
      {
        id: 'sentry-obs',
        label: 'SENTRY_PII_SCRUB',
        role: 'Git SHA Release Monitoring & Redaction',
        ipOrMetric: '30/30 Jest • 13/13 E2E',
        vlanOrLayer: 'Observability • Sentry v11',
        detailsEn: 'Scrubs request.data, headers, cookies, user identifiers, and DSN credentials before dispatching 5xx events to Sentry v11.',
        detailsId: 'Menyaring request.data, header, cookie, identitas pengguna, dan kredensial DSN sebelum mengirimkan event error 5xx ke Sentry v11.',
      },
    ],
    configSnippet: {
      filename: 'nginx-padinadi-cache.conf',
      language: 'Nginx',
      code: `# Padinadi AERP Cloud Run Nginx Compression & Cache Hierarchy
gzip on;
gzip_proxied any;
gzip_comp_level 6;
gzip_types text/plain text/css application/javascript application/json image/svg+xml application/manifest+json;

location = /index.html {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}

location /assets/ {
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

location ~* ^/(logo\\.webp|favicon\\.png|og-image\\.png)$ {
    expires 1d;
    add_header Cache-Control "public, max-age=86400";
}`,
    },
  },
  'dual-isp-redundant-network': {
    topologyTitle: 'AN-NAHL DUAL-WAN RECURSIVE FAILOVER & PCQ TOPOLOGY',
    nodes: [
      {
        id: 'isp-1',
        label: 'ISP_01_FIBER',
        role: 'Primary Fiber Uplink (100 Mbps)',
        ipOrMetric: '103.10.10.1 • Dist: 1',
        vlanOrLayer: 'WAN eth1 / Probe 1.1.1.1',
        detailsEn: 'Primary optical transit monitored continuously via recursive ICMP ping scope=10 -> target-scope=11.',
        detailsId: 'Jalur fiber utama yang dipantau terus-menerus via ping rekursif (scope=10 -> target-scope=11).',
      },
      {
        id: 'isp-2',
        label: 'ISP_02_BACKUP',
        role: 'Secondary Redundant Uplink',
        ipOrMetric: '180.20.20.1 • Dist: 2',
        vlanOrLayer: 'WAN eth2 / Probe 9.9.9.9',
        detailsEn: 'Automatic cold-hot failover standby uplink taking over all campus NAT traffic in under 2.5 seconds.',
        detailsId: 'Uplink cadangan otomatis yang langsung mengambil alih trafik kampus dalam waktu < 2,5 detik saat ISP-1 putus.',
      },
      {
        id: 'mikrotik-core',
        label: 'MIKROTIK_CORE',
        role: 'RouterOS v7 Gateway + Mangle/PCQ',
        ipOrMetric: '10.10.0.1/22',
        vlanOrLayer: 'Core L3 + Layer 7 FW',
        detailsEn: 'Runs recursive routing table, Queue Tree PCQ fair-share shaper, and Layer-7 domain filtering.',
        detailsId: 'Menjalankan tabel routing rekursif, pembagian bandwidth adil PCQ Queue Tree, dan firewall Layer 7.',
      },
      {
        id: 'campus-aps',
        label: 'TP_LINK_OMADA_APS',
        role: 'Managed Campus Wi-Fi + Captive Portal',
        ipOrMetric: 'VLAN 10 Staff / VLAN 20 Student',
        vlanOrLayer: '802.1Q Trunk + Portal',
        detailsEn: 'Isolates administrative staff subnets from student Wi-Fi with role-authenticated captive portal login.',
        detailsId: 'Memisahkan subnet staf administrasi dan siswa menggunakan VLAN trunking dan portal autentikasi kustom.',
      },
    ],
    configSnippet: {
      filename: 'mikrotik-dual-isp-pcq.rsc',
      language: 'RouterOS v7',
      code: `# 1. Recursive Health-Check Routes (< 2.5s Failover)
/ip route
add dst-address=1.1.1.1/32 gateway=103.10.10.1 scope=10
add dst-address=9.9.9.9/32 gateway=180.20.20.1 scope=10
add dst-address=0.0.0.0/0 gateway=1.1.1.1 target-scope=11 distance=1 check-gateway=ping
add dst-address=0.0.0.0/0 gateway=9.9.9.9 target-scope=11 distance=2 check-gateway=ping

# 2. Fair-Share PCQ Queue Types & Tree
/queue type
add name=PCQ-DL kind=pcq pcq-classifier=dst-address pcq-rate=15M
add name=PCQ-UL kind=pcq pcq-classifier=src-address pcq-rate=5M
/queue tree
add name=CAMPUS_DOWN parent=ether3-LAN packet-mark=student_pkt queue=PCQ-DL max-limit=70M`,
    },
  },
  'enterprise-fortinet-siem': {
    topologyTitle: 'FORTINET SECURITY FABRIC & WAZUH SIEM PIPELINE',
    nodes: [
      {
        id: 'fortigate-ha',
        label: 'FORTIGATE_HA',
        role: 'Perimeter UTM & IPS Firewall',
        ipOrMetric: '10.20.30.1/24',
        vlanOrLayer: 'Perimeter L3-L7 + HA',
        detailsEn: 'Active-Passive firewall cluster enforcing IPS signatures, SSL inspection, and syslog export.',
        detailsId: 'Cluster firewall Active-Passive yang menerapkan signature IPS, inspeksi UTM, dan ekspor syslog terstruktur.',
      },
      {
        id: 'wazuh-siem',
        label: 'WAZUH_SIEM_MGR',
        role: 'Central Log Collector & Alerting',
        ipOrMetric: '10.20.30.15 • UDP/514',
        vlanOrLayer: 'SOC Telemetry Plane',
        detailsEn: 'Aggregates FortiGate syslog events and Windows/Linux agent telemetry with automated anomaly rules.',
        detailsId: 'Mengumpulkan syslog FortiGate serta telemetri agen Windows/Linux untuk deteksi anomali real-time.',
      },
      {
        id: 'win-ad',
        label: 'WINDOWS_SRV_AD',
        role: 'Directory & Wazuh Agent Host',
        ipOrMetric: '10.20.40.10',
        vlanOrLayer: 'Internal Corp VLAN 40',
        detailsEn: 'Monitored via Wazuh Agent for authentication audits, privilege escalation checks, and FIM integrity.',
        detailsId: 'Dipantau agen Wazuh untuk audit login AD, deteksi eskalasi hak akses, dan integritas file sistem.',
      },
      {
        id: 'zimbra-mail',
        label: 'ZIMBRA_LINUX_VM',
        role: 'Virtualized Enterprise Mail Cluster',
        ipOrMetric: '10.20.50.25 • SMTP/TLS',
        vlanOrLayer: 'DMZ Server VLAN 50',
        detailsEn: 'Linux KVM/VMware mail node hardened with SPF/DKIM/DMARC records and syslog forwarding.',
        detailsId: 'Server email Zimbra tervirtualisasi di Linux dengan proteksi SPF/DKIM/DMARC serta forwarding log.',
      },
    ],
    configSnippet: {
      filename: 'fortios-wazuh-telemetry.conf',
      language: 'FortiOS CLI',
      code: `config log syslogd setting
    set status enable
    set server "10.20.30.15"
    set port 514
    set facility local7
end
config firewall policy
    edit 12
        set name "DMZ_ZIMBRA_HARDENED_IN"
        set srcintf "wan1"
        set dstintf "dmz-vlan50"
        set action accept
        set utm-status enable
        set ips-sensor "high_security"
        set logtraffic all
    next
end`,
    },
  },
  'published-technical-books': {
    topologyTitle: 'MULTI-VENDOR CURRICULUM & 5-BOOK PUBLISHING PIPELINE',
    nodes: [
      {
        id: 'ccnp-vol',
        label: 'CISCO_CCNP_254P',
        role: 'Enterprise Routing & BGP Textbook',
        ipOrMetric: '254 Pages • Dec 2023',
        vlanOrLayer: 'Pillar: Core Backbone',
        detailsEn: 'Comprehensive CCNP lab manual covering multi-area OSPF, BGP Route Reflectors, and DMVPN.',
        detailsId: 'Buku praktikum CCNP komprehensif membahas OSPF multi-area, BGP Route Reflector, dan DMVPN.',
      },
      {
        id: 'ccna-vol',
        label: 'CISCO_CCNA_117P',
        role: 'CCNA 200-301 Fundamentals Guide',
        ipOrMetric: '117 Pages • Jun 2023',
        vlanOrLayer: 'Pillar: Switching & VLSM',
        detailsEn: 'Structured switching, VLAN, STP, and IPv4 subnetting textbook used across student workshops.',
        detailsId: 'Buku panduan switching, VLAN, STP, dan subnetting VLSM untuk kelas pelatihan networking.',
      },
      {
        id: 'mikrotik-vols',
        label: 'MIKROTIK_276P',
        role: 'MTCNA (199p) + MTCRE (77p)',
        ipOrMetric: '276 Pages • Nov 2022',
        vlanOrLayer: 'Pillar: RouterOS Mastery',
        detailsEn: 'Dual MikroTik volumes bridging basic RouterOS firewalls & PCQ up to recursive failover & tunnels.',
        detailsId: 'Dua buku MikroTik dari dasar firewall & PCQ hingga recursive failover dan VPN tunneling.',
      },
      {
        id: 'aws-vol',
        label: 'AWS_CLOUD_125P',
        role: 'Amazon With Saturn (AWS Cloud)',
        ipOrMetric: '125 Pages • Apr 2024',
        vlanOrLayer: 'Pillar: Cloud VPC & IAM',
        detailsEn: 'Modern cloud architecture primer mapping on-prem routing concepts directly into AWS VPC & ALB.',
        detailsId: 'Panduan arsitektur cloud modern yang memetakan konsep routing jaringan ke dalam AWS VPC & ALB.',
      },
    ],
    configSnippet: {
      filename: 'curriculum-syllabus-manifest.yaml',
      language: 'YAML Spec',
      code: `author: "Muhammad Ihsan Malarangeng"
total_publications: 5
total_pages: 772
volumes:
  - title: "Path Of Cisco #2 - CCNP"
    pages: 254
    topics: [BGP_RR, MultiArea_OSPF, RouteMaps, DMVPN_Phase3]
  - title: "Path Of MikroTik - MTCNA"
    pages: 199
    topics: [QueueTree_PCQ, Firewall_Mangle, Captive_Portal]
  - title: "Amazon With Saturn - AWS"
    pages: 125
    topics: [VPC_Tiering, IAM_LeastPrivilege, CloudFront_ALB]`,
    },
  },
  'cisco-enterprise-routing-backbone': {
    topologyTitle: 'AS 65001 BGP ROUTE REFLECTOR & HSRP GATEWAY FABRIC',
    nodes: [
      {
        id: 'rr-core',
        label: 'CORE_BGP_RR',
        role: 'AS 65001 iBGP Route Reflector',
        ipOrMetric: 'Loopback 10.255.0.1/32',
        vlanOrLayer: 'OSPF Area 0 Underlay',
        detailsEn: 'Eliminates full-mesh iBGP peering overhead across enterprise branches with BFD sub-second detection.',
        detailsId: 'Menghilangkan kebutuhan full-mesh iBGP antar cabang dengan deteksi failover sub-detik BFD.',
      },
      {
        id: 'edge-1',
        label: 'EDGE_PEER_A',
        role: 'Primary Upstream eBGP Border',
        ipOrMetric: 'Local-Pref 200',
        vlanOrLayer: 'WAN Transit A',
        detailsEn: 'Preferred outbound transit selected via BGP Local-Preference route-map policy.',
        detailsId: 'Jalur keluar utama yang diprioritaskan menggunakan kebijakan route-map BGP Local-Preference.',
      },
      {
        id: 'dist-hsrp',
        label: 'DIST_HSRP_PAIR',
        role: 'First-Hop Redundancy VIP',
        ipOrMetric: 'VIP 172.16.10.1 • Preempt',
        vlanOrLayer: 'Active/Standby SVI',
        detailsEn: 'Guarantees zero single-point failure at user default gateways across core distribution VLANs.',
        detailsId: 'Menjamin tidak ada titik kegagalan tunggal pada gateway default klien melalui HSRP preempt.',
      },
      {
        id: 'branch-dmvpn',
        label: 'BRANCH_DMVPN',
        role: 'Encrypted Spoke-to-Spoke VPN',
        ipOrMetric: 'NHRP + IPsec AES-256',
        vlanOrLayer: 'Tunnel0 Overlay',
        detailsEn: 'Direct dynamic branch-to-branch tunnels bypassing headquarters hub bottlenecks.',
        detailsId: 'Terowongan dinamis langsung antar cabang terenkripsi AES-256 tanpa membebani router pusat.',
      },
    ],
    configSnippet: {
      filename: 'cisco-bgp-rr-hsrp.ios',
      language: 'Cisco IOS',
      code: `router ospf 1
 router-id 10.255.0.1
 network 10.255.0.0 0.0.255.255 area 0
 bfd all-interfaces
!
router bgp 65001
 bgp log-neighbor-changes
 neighbor IBGP_CLIENTS peer-group
 neighbor IBGP_CLIENTS remote-as 65001
 neighbor IBGP_CLIENTS update-source Loopback0
 neighbor IBGP_CLIENTS route-reflector-client
!
interface Vlan10
 standby 10 ip 172.16.10.1
 standby 10 priority 110
 standby 10 preempt`,
    },
  },
  'mtcna-mtcre-academy-trainer': {
    topologyTitle: 'SANDBOX LAB CLUSTER FOR 500+ NETWORKING PARTICIPANTS',
    nodes: [
      {
        id: 'eve-ng-host',
        label: 'LAB_HYPERVISOR',
        role: 'Virtualized RouterOS & Cisco Lab Pods',
        ipOrMetric: '30+ Concurrent Pods',
        vlanOrLayer: 'Isolated Bridge Mesh',
        detailsEn: 'Hosts isolated multi-router student labs for live routing diagnostics and certification exams.',
        detailsId: 'Menyediakan puluhan pod virtual terisolasi bagi peserta untuk simulasi routing langsung.',
      },
      {
        id: 'ospf-pod',
        label: 'MTCRE_ROUTING_POD',
        role: 'Recursive Failover + GRE/OSPF Labs',
        ipOrMetric: '100% Hands-On Scenarios',
        vlanOrLayer: 'Track: MTCRE Exam Prep',
        detailsEn: 'Structured troubleshooting labs where students repair broken routes, loops, and encrypted tunnels.',
        detailsId: 'Modul troubleshooting langsung di mana peserta memperbaiki jalur routing putus dan terowongan VPN.',
      },
      {
        id: 'qos-pod',
        label: 'MTCNA_FIREWALL_POD',
        role: 'Firewall Filter, NAT & PCQ Labs',
        ipOrMetric: '500+ Alumni Mentored',
        vlanOrLayer: 'Track: MTCNA Foundation',
        detailsEn: 'Hands-on labs building stateful rules, Layer-7 blocks, and Queue Tree prioritization from scratch.',
        detailsId: 'Praktikum membangun aturan firewall stateful, blokir Layer-7, dan Queue Tree dari nol.',
      },
    ],
    configSnippet: {
      filename: 'academy-lab-gre-ospf.rsc',
      language: 'RouterOS CLI',
      code: `# Live Lab Template: Encrypted GRE Tunnel + OSPF Backbone
/interface gre
add name=gre-branch1 remote-address=203.0.113.2 ipsec-secret="S@turnLab2026"
/ip address
add address=172.30.1.1/30 interface=gre-branch1
/routing ospf instance
add name=lab-ospf router-id=1.1.1.1
/routing ospf area
add name=backbone instance=lab-ospf area-id=0.0.0.0`,
    },
  },
};
