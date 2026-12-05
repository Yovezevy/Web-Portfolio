export interface NoteSection {
  heading: string;
  bodyEn: string;
  bodyId: string;
  codeBlock?: {
    language: string;
    code: string;
  };
}

export interface EngineeringNote {
  id: string;
  slug: string;
  category: 'CTF Writeup' | 'Routing & BGP' | 'Security & SIEM' | 'Cloud';
  titleEn: string;
  titleId: string;
  summaryEn: string;
  summaryId: string;
  readTime: string;
  date: string;
  tags: string[];
  sections: NoteSection[];
}

export const notesData: EngineeringNote[] = [
  {
    id: 'note-dual-isp-recursive',
    slug: 'dual-isp-recursive-failover-routeros-v7',
    category: 'Routing & BGP',
    titleEn: 'Designing Sub-2.5s Dual-ISP Recursive Failover & PCQ Fairness on RouterOS v7',
    titleId: 'Merancang Failover Dual-ISP < 2,5 Detik & QoS PCQ pada MikroTik RouterOS v7',
    summaryEn:
      'Why standard check-gateway fails when an upstream ONT stays powered on during fiber cuts—and how scope/target-scope recursive probes solve blackhole outages.',
    summaryId:
      'Mengapa check-gateway standar sering gagal saat ONT masih menyala ketika kabel fiber putus—dan bagaimana recursive routing scope/target-scope menuntaskan masalah ini.',
    readTime: '6 min read',
    date: '2026-02-14',
    tags: ['MikroTik RouterOS v7', 'Recursive Routing', 'PCQ QoS', 'SLA 99.98%'],
    sections: [
      {
        heading: '01 // The Upstream Fiber Cut Trap',
        bodyEn:
          'When an ISP backbone experiences a fiber cut upstream of your local modem/ONT, the Ethernet interface between MikroTik and the ONT stays physically UP (running). Consequently, static default routes pointing directly to the modem IP never drop—causing 100% packet blackholing even when a backup ISP is plugged in.',
        bodyId:
          'Ketika terjadi putus kabel fiber di jalur upstream ISP, port Ethernet antara MikroTik dan modem/ONT tetap berstatus UP. Akibatnya, static route standar yang langsung menunjuk ke gateway modem tidak akan pernah mati—menyebabkan koneksi terputus total meskipun ISP cadangan tersedia.',
      },
      {
        heading: '02 // Recursive Check-Gateway Architecture (RouterOS v7)',
        bodyEn:
          'By probing external Anycast hosts (1.1.1.1 via ISP-1, 9.9.9.9 via ISP-2) with distinct scope and target-scope values, RouterOS verifies true end-to-end Internet reachability rather than local modem reachability.',
        bodyId:
          'Dengan melakukan probe ke IP Anycast eksternal (1.1.1.1 lewat ISP-1, 9.9.9.9 lewat ISP-2) menggunakan pengaturan scope dan target-scope yang tepat, RouterOS menguji konektivitas Internet sesungguhnya.',
        codeBlock: {
          language: 'routeros',
          code: `/ip route
# Probe routes through physical WAN gateways
add dst-address=1.1.1.1/32 gateway=103.10.10.1 scope=10 comment="ISP1_Probe"
add dst-address=9.9.9.9/32 gateway=180.20.20.1 scope=10 comment="ISP2_Probe"

# Recursive Default Routes with failover metrics
add dst-address=0.0.0.0/0 gateway=1.1.1.1 target-scope=11 distance=1 check-gateway=ping comment="PRIMARY_ISP1"
add dst-address=0.0.0.0/0 gateway=9.9.9.9 target-scope=11 distance=2 check-gateway=ping comment="BACKUP_ISP2"`,
        },
      },
      {
        heading: '03 // Fair-Share Bandwidth with Queue Tree + PCQ',
        bodyEn:
          'Once packets exit cleanly, Mangle marks traffic streams so a Per Connection Queue (PCQ) classifier dynamically divides available throughput equally among active campus users—blocking single-device download spikes from starving staff meetings.',
        bodyId:
          'Setelah jalur keluar stabil, Mangle menandai aliran paket sehingga Queue Tree berbasis PCQ membagi lebar pita secara adil ke setiap pengguna aktif tanpa mematikan aktivitas rapat staf.',
      },
    ],
  },
  {
    id: 'note-compfest-ctf-forensics',
    slug: 'compfest-ctf-packet-forensics-notes',
    category: 'CTF Writeup',
    titleEn: 'Compfest UI CTF Field Notes: Network Forensics, Tunnel Extraction & Protocol Puzzles',
    titleId: 'Catatan CTF Compfest UI: Forensik Paket Jaringan, Ekstraksi Tunnel & Protokol',
    summaryEn:
      'Methodology used to place Rank 6 at Compfest CTF UI—covering rapid tshark stream filtering, covert DNS/ICMP exfiltration detection, and hex payload reconstruction.',
    summaryId:
      'Metodologi yang digunakan hingga meraih Peringkat 6 Compfest CTF UI—mencakup penyaringan stream tshark cepat, deteksi eksfiltrasi DNS/ICMP, dan rekonstruksi payload heksadesimal.',
    readTime: '7 min read',
    date: '2026-08-22',
    tags: ['Compfest UI', 'Rank 6', 'Wireshark / tshark', 'ICMP Exfil'],
    sections: [
      {
        heading: '01 // Triage High-Signal Streams in 60 Seconds',
        bodyEn:
          'In timed national CTF competitions, opening a 50 MB PCAP GUI blind wastes crucial minutes. Always start with protocol hierarchy statistics and conversation endpoints to spot anomalous ICMP echo payloads or non-standard TCP ports.',
        bodyId:
          'Dalam lomba CTF berbatas waktu, membuka PCAP 50 MB secara manual menghabiskan waktu berharga. Selalu mulai dari statistik hierarki protokol dan endpoint untuk menemukan payload ICMP atau port TCP anomali.',
        codeBlock: {
          language: 'bash',
          code: `# 1. Inspect protocol distribution
tshark -r capture.pcapng -q -z io,phs

# 2. Extract suspicious ICMP payload data payloads sorted by sequence
tshark -r capture.pcapng -Y "icmp.type==8" -T fields -e icmp.seq -e data.data | sort -n`,
        },
      },
      {
        heading: '02 // Detecting Covert Hex-Encoded Flag Chunks',
        bodyEn:
          'Attackers and CTF challenge authors frequently hide secrets inside ICMP data padding or DNS TXT queries using hex or base64 encoding. Reassembling ordered sequence numbers and decoding cleanly reveals the flag payload without manual copy-paste errors.',
        bodyId:
          'Pembuat soal CTF sering menyisipkan rahasia di dalam padding ICMP atau DNS TXT dalam format hex/base64. Mengurutkan nomor sequence lalu mendekodekannya mengungkap flag dengan akurat.',
      },
    ],
  },
  {
    id: 'note-fortigate-wazuh-siem',
    slug: 'fortigate-wazuh-siem-syslog-pipeline',
    category: 'Security & SIEM',
    titleEn: 'Integrating FortiGate HA Syslog Telemetry with Wazuh SIEM Active-Response',
    titleId: 'Integrasi Telemetri Syslog FortiGate HA dengan Wazuh SIEM Active-Response',
    summaryEn:
      'Production deployment notes from enterprise security internship: streaming FortiGate IPS/UTM events to Wazuh Manager for real-time brute-force and anomaly correlation.',
    summaryId:
      'Catatan implementasi produksi saat magang security engineering: mengalirkan event IPS/UTM FortiGate ke Wazuh Manager untuk korelasi brute-force secara real-time.',
    readTime: '5 min read',
    date: '2025-05-10',
    tags: ['Fortinet FortiGate', 'Wazuh SIEM', 'Syslog UDP/514', 'SOC Telemetry'],
    sections: [
      {
        heading: '01 // Structured Syslog Forwarding on FortiOS',
        bodyEn:
          'To ensure Wazuh native FortiGate decoders parse threat severity, source IP, and UTM action without custom regex failures, configure syslogd logging in CEF/default structured key-value format pointing directly to the Wazuh collector interface.',
        bodyId:
          'Agar decoder bawaan Wazuh dapat mem-parsing tingkat ancaman dan IP sumber secara otomatis, aktifkan syslogd pada FortiOS mengarah ke interface kolektor Wazuh.',
        codeBlock: {
          language: 'fortios',
          code: `config log syslogd setting
    set status enable
    set server "10.20.30.15"
    set port 514
    set facility local7
    set source-ip "10.20.30.1"
end
config log syslogd filter
    set severity information
    set anomaly enable
end`,
        },
      },
      {
        heading: '02 // Correlating Windows Server & Mail Infrastructure Alerts',
        bodyEn:
          'Combining perimeter FortiGate drop events with Wazuh agent telemetry from Windows Server AD and virtualized Zimbra Linux mail services eliminates blind spots between external scans and lateral host authentication failures.',
        bodyId:
          'Menggabungkan log drop perimeter FortiGate dengan agen Wazuh pada Windows Server dan Zimbra mail Linux menutup celah visibilitas dari pemindaian eksternal hingga percobaan login internal.',
      },
    ],
  },
  {
    id: 'note-bgp-ospf-redistribution',
    slug: 'bgp-route-reflector-ospf-loop-prevention',
    category: 'Routing & BGP',
    titleEn: 'Preventing Routing Loops in BGP Route-Reflector & Mutual OSPF Redistribution',
    titleId: 'Mencegah Routing Loop pada BGP Route-Reflector & Redistribusi OSPF Timbal-Balik',
    summaryEn:
      'Field blueprint for ISP/campus backbones: controlling Administrative Distance and route tags during dual-point mutual redistribution.',
    summaryId:
      'Panduan lapangan untuk backbone ISP/kampus: pengendalian Administrative Distance dan route tag saat redistribusi dua titik.',
    readTime: '6 min read',
    date: '2025-11-04',
    tags: ['Cisco CCNP', 'BGP Route Reflector', 'OSPF Multi-Area', 'Route Tags'],
    sections: [
      {
        heading: '01 // The Two-Point Redistribution Hazard',
        bodyEn:
          'Redistributing routes at two redundant border routers without route tagging invites feedback loops—where an EIGRP/OSPF route learned from Core A is re-advertised into OSPF, and re-injected back with a lower Administrative Distance.',
        bodyId:
          'Melakukan redistribusi di dua router perbatasan tanpa penandaan tag berisiko menimbulkan routing loop ketika rute eksternal dipelajari kembali dengan Administrative Distance lebih rendah.',
        codeBlock: {
          language: 'ios',
          code: `route-map OSPF_TO_BGP deny 10
 match tag 65001
route-map OSPF_TO_BGP permit 20
 set tag 110
!
router bgp 65001
 address-family ipv4
  neighbor 10.0.0.2 route-reflector-client
  redistribute ospf 1 route-map OSPF_TO_BGP`,
        },
      },
    ],
  },
  {
    id: 'note-juaragcp-vpc-security',
    slug: 'hybrid-cloud-vpc-segmentation-juaragcp',
    category: 'Cloud',
    titleEn: 'Zero-Trust Multi-Subnet VPC Segmentation Across AWS & Google Cloud (#JuaraGCP)',
    titleId: 'Segmentasi VPC Multi-Subnet Zero-Trust di AWS & Google Cloud (#JuaraGCP)',
    summaryEn:
      'Translating traditional VLAN/ACL perimeter thinking into cloud-native VPC firewall rules, IAP SSH tunneling, and serverless HTTPS ingress.',
    summaryId:
      'Menerjemahkan konsep VLAN dan ACL tradisional ke firewall VPC cloud-native, tunneling SSH via Identity-Aware Proxy (IAP), dan ingress HTTPS tanpa mengekspos IP publik.',
    readTime: '4 min read',
    date: '2025-09-18',
    tags: ['#JuaraGCP', 'AWS VPC', 'Zero-Trust', 'IAM Least Privilege'],
    sections: [
      {
        heading: '01 // Eliminating Public SSH Ports (TCP/22)',
        bodyEn:
          'Just as enterprise routers restrict VTY management to dedicated jump subnets, cloud compute instances should never expose 0.0.0.0/0 on port 22. Using Google Cloud IAP TCP forwarding or AWS SSM removes attack surfaces completely.',
        bodyId:
          'Seperti halnya pembatasan akses VTY di router enterprise, instance cloud tidak seharusnya membuka port 22 ke 0.0.0.0/0. Menggunakan Google Cloud IAP atau AWS SSM menghilangkan permukaan serangan.',
        codeBlock: {
          language: 'bash',
          code: `# Zero public IP SSH access via Google Cloud Identity-Aware Proxy
gcloud compute ssh prod-bastion-node \\
  --zone=asia-southeast2-a \\
  --tunnel-through-iap`,
        },
      },
    ],
  },
];
