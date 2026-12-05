export interface TechnicalBook {
  id: string;
  title: string;
  subtitle: string;
  pages: number;
  date: string;
  vendor: 'Cisco Systems' | 'MikroTik' | 'AWS Cloud';
  level: string;
  accentGradient: string;
  summaryEn: string;
  summaryId: string;
  chapters: { number: string; title: string; focus: string }[];
  keyLabs: string[];
}

export const booksData: TechnicalBook[] = [
  {
    id: 'ccnp-book',
    title: 'Path Of Cisco #2 — CCNP',
    subtitle: 'Enterprise Core Routing, BGP Path Control & Redistribution',
    pages: 254,
    date: 'December 2023',
    vendor: 'Cisco Systems',
    level: 'Professional (ENCOR / ENARSI)',
    accentGradient: 'from-blue-600/30 via-cyan-500/15 to-[#0d0d0d]',
    summaryEn:
      'Deep-dive enterprise networking handbook covering multi-area OSPF tuning, BGP Route Reflectors, policy-based redistribution without routing loops, and HSRP/VRRP gateway resiliency.',
    summaryId:
      'Buku panduan jaringan enterprise mendalam membahas optimasi OSPF multi-area, BGP Route Reflector, redistribusi routing bebas loop, serta ketahanan gateway HSRP/VRRP.',
    chapters: [
      { number: 'CH 01', title: 'Enterprise Campus Hierarchical Design', focus: 'Core-Distribution-Access & STP Tuning' },
      { number: 'CH 02', title: 'Multi-Area OSPF & LSA Type Engineering', focus: 'Stub, Totally Stubby & NSSA Optimization' },
      { number: 'CH 03', title: 'EIGRP Named Mode & Variance Tuning', focus: 'Unequal-Cost Load Balancing' },
      { number: 'CH 04', title: 'Route Maps, Prefix-Lists & Redistribution', focus: 'Preventing Suboptimal Paths & Loops' },
      { number: 'CH 05', title: 'Enterprise BGP & Route Reflectors', focus: 'iBGP Full-Mesh Scaling & Local-Pref' },
      { number: 'CH 06', title: 'DMVPN Phase 3 & IPsec Cryptography', focus: 'Spoke-to-Spoke Dynamic Tunneling' },
      { number: 'CH 07', title: 'First-Hop Redundancy (HSRP & VRRP)', focus: 'BFD Sub-Second Failover Verification' },
    ],
    keyLabs: [
      'AS-Wide BGP Route Reflector Cluster with Dual Upstream',
      'Mutual OSPF-EIGRP Redistribution with Route Tag Filtering',
      'DMVPN Phase 3 Spoke-to-Spoke Encrypted Branch Lab',
    ],
  },
  {
    id: 'mtcna-book',
    title: 'Path Of MikroTik — MTCNA',
    subtitle: 'RouterOS v7 Administration, Queue Tree QoS & Firewall Hardening',
    pages: 199,
    date: 'November 2022',
    vendor: 'MikroTik',
    level: 'Associate Certification Guide',
    accentGradient: 'from-cyan-500/25 via-blue-500/15 to-[#0d0d0d]',
    summaryEn:
      'Comprehensive Indonesian & English laboratory reference for MikroTik RouterOS administration, featuring hierarchical Queue Tree with PCQ, stateful firewall filtering, and wireless bridging.',
    summaryId:
      'Referensi praktikum komprehensif untuk administrasi MikroTik RouterOS, mencakup Queue Tree hierarkis dengan PCQ, stateful firewall, DHCP hardening, dan wireless bridging.',
    chapters: [
      { number: 'CH 01', title: 'RouterOS Architecture, WinBox & Netinstall', focus: 'Recovery & Initial Hardening' },
      { number: 'CH 02', title: 'Bridging, VLAN & Layer-2 Switching', focus: 'Hardware Offloading & RSTP' },
      { number: 'CH 03', title: 'Static Routing & Gateway Failover', focus: 'Check-Gateway & Distance Metrics' },
      { number: 'CH 04', title: 'Stateful Firewall & Connection Tracking', focus: 'Input / Forward Chains & NAT Masquerade' },
      { number: 'CH 05', title: 'Bandwidth Management: Simple Queue vs PCQ', focus: 'Mangle Marking & Queue Tree Hierarchy' },
      { number: 'CH 06', title: 'Hotspot Captive Portal & PPPoE Server', focus: 'User Profiles & Walled Garden' },
    ],
    keyLabs: [
      'Fair-Share Campus Wi-Fi with PCQ Download/Upload Queues',
      'Branded Captive Portal with Employee vs Student Tiers',
      'PPPoE Concentrator & Dynamic Address-List Security',
    ],
  },
  {
    id: 'aws-book',
    title: 'Amazon With Saturn — AWS',
    subtitle: 'Cloud Infrastructure, VPC Subnets, IAM Zero-Trust & High Availability',
    pages: 125,
    date: 'April 2024',
    vendor: 'AWS Cloud',
    level: 'Cloud Practitioner & Solutions',
    accentGradient: 'from-indigo-500/25 via-blue-500/15 to-[#0d0d0d]',
    summaryEn:
      'Practical bridge for network engineers transitioning into cloud architecture—covering Amazon VPC CIDR segmentation, NAT Gateways, ALB auto-scaling, and IAM least-privilege policies.',
    summaryId:
      'Jembatan praktis bagi network engineer menuju arsitektur cloud—membahas segmentasi CIDR Amazon VPC, NAT Gateway, Auto Scaling ALB, serta kebijakan IAM least-privilege.',
    chapters: [
      { number: 'CH 01', title: 'Cloud Networking vs On-Premise Topologies', focus: 'Regions, AZs & Shared Responsibility' },
      { number: 'CH 02', title: 'Amazon VPC, Subnets & Route Tables', focus: 'Public/Private Tiering & IGW' },
      { number: 'CH 03', title: 'Security Groups, NACL & Bastion Access', focus: 'Defense-in-Depth Packet Filtering' },
      { number: 'CH 04', title: 'EC2, Application Load Balancer & ASG', focus: 'Multi-AZ Fault Tolerance' },
      { number: 'CH 05', title: 'S3 Static Hosting, CloudFront & Route 53', focus: 'Edge Caching & Latency Routing' },
      { number: 'CH 06', title: 'IAM Policies, Roles & CloudWatch Telemetry', focus: 'Auditing & Cost Alarms' },
    ],
    keyLabs: [
      '3-Tier Highly Available VPC with NAT Gateway',
      'Zero-SSH Private EC2 Access via Systems Manager Session',
      'Edge-Accelerated Web Deployment with S3 + CloudFront',
    ],
  },
  {
    id: 'ccna-book',
    title: 'Path Of Cisco — CCNA',
    subtitle: 'Switching, VLAN Trunking, Subnetting Mastery & OSPF Foundations',
    pages: 117,
    date: 'June 2023',
    vendor: 'Cisco Systems',
    level: 'Associate (200-301)',
    accentGradient: 'from-blue-500/25 via-sky-500/15 to-[#0d0d0d]',
    summaryEn:
      'Structured foundation manual used to mentor 500+ networking students—breaking down binary VLSM subnetting, 802.1Q trunking, EtherChannel LACP, and single-area OSPF.',
    summaryId:
      'Buku panduan fondasi terstruktur yang digunakan untuk membimbing 500+ peserta—membahas subnetting VLSM, trunking 802.1Q, EtherChannel LACP, hingga OSPF single-area.',
    chapters: [
      { number: 'CH 01', title: 'OSI Model & Encapsulation Mechanics', focus: 'Frame to Packet Flow Inspection' },
      { number: 'CH 02', title: 'Fast Binary Subnetting & VLSM', focus: 'Zero-Waste Enterprise Addressing' },
      { number: 'CH 03', title: 'VLANs, 802.1Q Trunks & Inter-VLAN Routing', focus: 'Router-on-a-Stick & Layer-3 SVI' },
      { number: 'CH 04', title: 'Rapid PVST+ & LACP EtherChannel', focus: 'Loop-Free Redundant Uplinks' },
      { number: 'CH 05', title: 'OSPFv2 Neighbor States & DR/BDR Election', focus: 'Wildcard Masks & Cost Tuning' },
      { number: 'CH 06', title: 'ACLs, NAT/PAT & SSH Device Hardening', focus: 'Securing IOS Management Plane' },
    ],
    keyLabs: [
      'Multi-Building Campus VLAN & LACP Core Switch Lab',
      'Standard & Extended ACL Traffic Isolation Scenarios',
      'Complete CCNA Capstone Enterprise Topology',
    ],
  },
  {
    id: 'mtcre-book',
    title: 'Path Of MikroTik #2 — MTCRE',
    subtitle: 'Advanced RouterOS Routing, Recursive Failover, OSPF & MPLS/VPN',
    pages: 77,
    date: 'November 2022',
    vendor: 'MikroTik',
    level: 'Routing Engineer Certification',
    accentGradient: 'from-sky-500/25 via-blue-600/15 to-[#0d0d0d]',
    summaryEn:
      'Focused specialist field guide covering recursive scope/target-scope failover routing, policy-based routing (PBR), GRE/EoIP over IPsec tunnels, and OSPF area design.',
    summaryId:
      'Panduan spesialis ringkas membahas recursive routing dengan scope/target-scope, Policy-Based Routing (PBR), terowongan GRE/EoIP terenkripsi IPsec, dan OSPF.',
    chapters: [
      { number: 'CH 01', title: 'Recursive Routing & Scope/Target-Scope', focus: 'Dual-ISP Auto-Failover Mechanics' },
      { number: 'CH 02', title: 'Equal-Cost Multi-Path (ECMP) & PCC', focus: 'Multi-WAN Load Balancing' },
      { number: 'CH 03', title: 'Policy-Based Routing (PBR) & Routing Marks', focus: 'Traffic Steering per Subnet' },
      { number: 'CH 04', title: 'VPN Tunnels: EoIP, IPIP, GRE & L2TP/IPsec', focus: 'Site-to-Site Branch Interconnect' },
      { number: 'CH 05', title: 'MikroTik OSPF Area & Virtual Links', focus: 'Redundant Dynamic Mesh Routing' },
    ],
    keyLabs: [
      'Sub-2.5s Recursive Dual-WAN Failover Monitoring 8.8.8.8/1.1.1.1',
      'Multi-Branch GRE over IPsec + OSPF Dynamic Failover',
      'PCC 2-ISP Bandwidth Aggregation Without Session Drops',
    ],
  },
];
