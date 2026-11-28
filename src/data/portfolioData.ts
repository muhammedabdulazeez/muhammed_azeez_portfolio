export type PageId =
  | 'home'
  | 'projects'
  | 'credentials'
  | 'tools'
  | 'experience'
  | 'contact'
  | 'resume';

export interface Project {
  id: string;
  title: string;
  category: 'cloud' | 'iam' | 'infrastructure';
  categoryLabel: string;
  problem: string;
  whatIDid: string;
  result: string;
  toolsUsed: string[];
  githubUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  images: string[];
  date: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerCategory: 'cloud' | 'offensive' | 'grc';
  date: string;
  image: string;
  credentialId?: string;
  verifyUrl: string;
  summary: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  howIUseIt: string;
  tools: string[];
}

export interface ProblemSolution {
  problem: string;
  solution: string;
  impact: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: 'Muhammed Abdulazeez',
  fullName: 'Muhammed Oluwatimileyin Abdulazeez',
  role: 'Cloud Security Analyst · IAM & Ethical Hacking',
  headline: 'Closing cloud security gaps before attackers find them.',
  bio: "I help teams secure their cloud before attackers find a way in—cutting excess AWS and GCP permissions, tightening VPC firewalls, and enforcing Zero-Trust MFA. I test every control hands-on, enjoy teaching the fundamentals, and I'm ready for a Security Analyst, Junior Engineer, or Pentester role.",
  email: 'muhammedabdulazeez770@gmail.com',
  obfuscatedEmail: 'muhammed [at] medxploit.sec',
  location: 'Lagos, Nigeria · Open to Remote & Relocation',
  availability: 'Open for Work · Full-Time, Junior & Intern Roles',
  githubProfile: 'https://github.com/muhammedabdulazeez',
  githubProjects: 'https://github.com/muhammedabdulazeez/projects',
  linkedin: 'https://www.linkedin.com/in/timi-azeez36/',
  twitter: 'https://x.com/Medxploit',
  medium: 'https://medium.com/@muhammedabdulazeez770',
  tryhackme: 'https://tryhackme.com/p/Muhammedazeez770',
  credly: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
  stats: [
    { label: 'Cloud & Security Projects', value: '10' },
    { label: 'Verified Credentials', value: '9' },
    { label: 'Cloud Platforms', value: 'AWS & GCP' },
    { label: 'Work Availability', value: 'Immediate' },
  ]
};

export const PROBLEMS_I_SOLVE: ProblemSolution[] = [
  {
    problem: 'Over-privileged IAM users and wildcard roles',
    solution: 'Scope custom AWS/GCP least-privilege roles and audit with Policy Analyzer.',
    impact: 'Prevents unauthorized privilege escalation.'
  },
  {
    problem: 'Exposed cloud instances and open ports',
    solution: 'Segment multi-VPC networks, enforce peering & firewall rules, and monitor traffic logs.',
    impact: 'Blocks unauthorized probes and shrinks attack surface.'
  },
  {
    problem: 'Weak logins lacking MFA or role gates',
    solution: 'Deploy Keycloak OIDC with mandatory TOTP MFA and strict route RBAC.',
    impact: 'Stops credential stuffing and unauthorized route access.'
  },
  {
    problem: 'Unmonitored cloud workloads, buckets, and containers',
    solution: 'Set up Cloud Monitoring alerts, lock Storage/SQL access, and run Cloud Run over HTTPS.',
    impact: 'Catches anomalies early and prevents data exposure.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'gcp-vpc-peering-showcase',
    title: 'GCP VPC Network Peering — Architecture & Lab',
    category: 'cloud',
    categoryLabel: 'VPC Peering',
    problem: 'Separate Google Cloud VPC networks default to full isolation, blocking private internal communication.',
    whatIDid: 'Configured bi-directional VPC Network Peering across RFC 1918 subnets, validated CIDR non-overlap, and built an interactive ping & route simulator.',
    result: 'Verified private internal ICMP connectivity across peered VPCs without public internet exposure.',
    toolsUsed: ['GCP VPC Peering', 'RFC 1918 Routing', 'CIDR Validation', 'ICMP Testing', 'gcloud CLI'],
    liveUrl: 'https://configuring-vpc-network-peering-acr.vercel.app/',
    images: [],
    date: '2026'
  },
  {
    id: 'gcp-multi-vpc-explorer',
    title: 'GCP Multi-VPC Architecture & Multi-NIC Routing',
    category: 'cloud',
    categoryLabel: 'Multi-VPC & IaC',
    problem: 'Workloads across separate tiers need strict network segmentation alongside multi-NIC routing control.',
    whatIDid: 'Built multi-VPC networks with multi-NIC routing, Terraform/gcloud IaC configurations, and an interactive lab inventory.',
    result: 'Delivered segmented multi-VPC routing with verified interface isolation and repeatable IaC blueprints.',
    toolsUsed: ['Multi-VPC Networks', 'Multi-NIC Routing', 'Terraform', 'gcloud CLI', 'Firewall Rules'],
    liveUrl: 'https://vpcproject.vercel.app/#inventory',
    githubUrl: 'https://github.com/muhammedabdulazeez/working-with-multiple-vpc-networks-multi-nic-routing',
    images: [],
    date: '2026'
  },
  {
    id: 'gcp-cloud-monitoring-lab',
    title: 'Google Cloud Monitoring & Observability Lab',
    category: 'infrastructure',
    categoryLabel: 'Cloud Observability',
    problem: 'Unmonitored compute metrics and missing alert thresholds delay detection of outages or abnormal load.',
    whatIDid: 'Configured Google Cloud Monitoring uptime checks, alerting policies, metric tracking, and an interactive observability guide.',
    result: 'Established real-time cloud resource visibility and actionable alert telemetry.',
    toolsUsed: ['Cloud Monitoring', 'Cloud Logging', 'Uptime Checks', 'Alert Policies', 'Observability'],
    liveUrl: 'https://monitor-resources-with-google-cloud-dusky.vercel.app/',
    images: [],
    date: '2026'
  },
  {
    id: 'authshield-360',
    title: 'AuthShield 360 — Zero-Trust IAM & OIDC Portal',
    category: 'iam',
    categoryLabel: 'Zero-Trust IAM',
    problem: 'Local password logins without MFA or role checks expose sensitive routes.',
    whatIDid: 'Deployed Keycloak 24 in Docker with Flask OIDC, mandatory TOTP MFA, and RBAC routes.',
    result: 'Authorized users received 200 OK while unauthorized access to /grades returned 403 Forbidden.',
    toolsUsed: ['Keycloak 24', 'OAuth 2.0 / OIDC', 'Docker', 'Flask', 'TOTP MFA', 'RBAC'],
    githubUrl: 'https://github.com/muhammedabdulazeez/projects/tree/main/authshield-360',
    thumbnail: '/assets/aistudio/proj-authshield_94134474.jpg',
    images: [
      '/assets/aistudio/proj-authshield_94134474.jpg',
      '/assets/aistudio/proj-authshield-rbac_8792f419.jpg'
    ],
    date: '2026'
  },
  {
    id: 'gcp-iam-least-privilege',
    title: 'Google Cloud IAM Least-Privilege Role & Policy Audit',
    category: 'iam',
    categoryLabel: 'Cloud IAM',
    problem: 'Broad predefined roles like Editor grant excess permissions to audit accounts.',
    whatIDid: 'Built a scoped custom "Audit Team Reviewer" role and audited access via GCP Policy Analyzer.',
    result: 'Confirmed exact read-only review permissions with zero unnecessary privileges.',
    toolsUsed: ['Google Cloud IAM', 'GCP Policy Analyzer', 'Cloud Audit Logs', 'Custom Roles'],
    githubUrl: 'https://github.com/muhammedabdulazeez/projects/tree/main/iam-least-privilege-project',
    thumbnail: '/assets/aistudio/proj-iam_deac8c6c.jpg',
    images: [
      '/assets/aistudio/proj-iam_deac8c6c.jpg',
      '/assets/aistudio/proj-iam-verify_d2fe28fe.jpg'
    ],
    date: '2026'
  },
  {
    id: 'gcp-vpc-firewall-rules',
    title: 'GCP VPC Firewall Rules & Network Traffic Security',
    category: 'cloud',
    categoryLabel: 'Network Security',
    problem: 'Permissive VPC firewall rules expose VMs to port scans and brute-force probes.',
    whatIDid: 'Configured stateful target-tagged VPC ingress rules and queried ALLOWED/DROPPED logs in Cloud Logging.',
    result: 'Blocked unauthorized ports and verified dropped packets in Cloud Logging.',
    toolsUsed: ['Google Cloud VPC', 'Firewall Policies', 'Target Tags', 'Cloud Logging'],
    githubUrl: 'https://github.com/muhammedabdulazeez/GCP-VPC-Firewall-Rules-Network-Security',
    thumbnail: '/assets/aistudio/proj-firewall_32bdbd78.jpg',
    images: [
      '/assets/aistudio/proj-firewall_32bdbd78.jpg',
      '/assets/aistudio/proj-firewall-logs_ffb2022d.jpg'
    ],
    date: '2026'
  },
  {
    id: 'aws-iam-users-groups',
    title: 'AWS IAM Users, Groups & Granular Permissions',
    category: 'iam',
    categoryLabel: 'AWS IAM',
    problem: 'Direct inline user policies cause permission sprawl and inconsistent access reviews.',
    whatIDid: 'Organized AWS IAM users into role-based groups with scoped managed policies.',
    result: 'Eliminated per-user policy sprawl using clean group-based least privilege.',
    toolsUsed: ['AWS IAM', 'IAM Groups', 'Managed Policies', 'Least Privilege'],
    githubUrl: 'https://github.com/muhammedabdulazeez/AWS-IAM-Users-Groups-Permissions',
    images: [],
    date: '2026'
  },
  {
    id: 'gcp-vpc-networking',
    title: 'Google Cloud Virtual Private Cloud (VPC) Architecture',
    category: 'cloud',
    categoryLabel: 'Cloud Networking',
    problem: 'Flat cloud networks let compromised workloads move laterally across tiers.',
    whatIDid: 'Built custom VPC networks with regional subnet CIDR segmentation and routing controls.',
    result: 'Isolated workloads cleanly across separate subnet boundaries.',
    toolsUsed: ['Google Cloud VPC', 'Custom Subnets', 'Routing Tables', 'gcloud CLI'],
    githubUrl: 'https://github.com/muhammedabdulazeez/Google-Cloud-Virtual-Private-Cloud-VPC-',
    images: [],
    date: '2026'
  },
  {
    id: 'gcp-cloud-storage-sql',
    title: 'Getting Started with Cloud Storage & Cloud SQL Security',
    category: 'infrastructure',
    categoryLabel: 'Data & Storage Security',
    problem: 'Misconfigured storage buckets and open SQL instances lead to cloud data leaks.',
    whatIDid: 'Configured Cloud Storage buckets and Cloud SQL instances with scoped IAM access controls.',
    result: 'Secured storage and database tiers behind controlled access boundaries.',
    toolsUsed: ['Google Cloud Storage', 'Cloud SQL', 'IAM Access Control', 'gcloud CLI'],
    githubUrl: 'https://github.com/muhammedabdulazeez/Getting-Started-with-Cloud-Storage-and-Cloud-SQL',
    images: [],
    date: '2026'
  },
  {
    id: 'gcp-hello-cloud-run',
    title: 'Containerized Deployment & Access Control on Cloud Run',
    category: 'infrastructure',
    categoryLabel: 'Container & Serverless',
    problem: 'Managing raw VM hosts adds OS patching overhead and widens attack surface.',
    whatIDid: 'Containerized a web service with Cloud Build and deployed it to Cloud Run with IAM invoker rules.',
    result: 'Delivered an isolated, HTTPS-enforced serverless endpoint with zero VM upkeep.',
    toolsUsed: ['Google Cloud Run', 'Cloud Build', 'Docker Containers', 'IAM Invoker'],
    githubUrl: 'https://github.com/muhammedabdulazeez/Hello-Cloud-Run-',
    images: [],
    date: '2026'
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-aws-educate-security',
    title: 'AWS Educate Getting Started with Security',
    issuer: 'Amazon Web Services (Credly)',
    issuerCategory: 'cloud',
    date: 'Nov 26, 2026',
    image: '/assets/aistudio/image_88759524.png',
    credentialId: 'Credly Verified Training Badge',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'AWS Identity and Access Management (IAM) and core AWS security services.'
  },
  {
    id: 'cert-cisco-ethical-hacker',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy (Credly)',
    issuerCategory: 'offensive',
    date: 'Nov 24, 2026',
    image: '/assets/aistudio/image_3a645b12.png',
    credentialId: 'Credly Verified · Intermediate',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'Scoping, executing, and reporting network and application penetration tests.'
  },
  {
    id: 'cert-cisco-cyber-threat-mgmt',
    title: 'Cyber Threat Management',
    issuer: 'Cisco Networking Academy (Credly)',
    issuerCategory: 'grc',
    date: 'Nov 23, 2026',
    image: '/assets/aistudio/image_0cd2fea5.png',
    credentialId: 'Credly Verified · Intermediate',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'CVSS scoring, Cyber Kill Chain, governance, risk management, and incident response.'
  },
  {
    id: 'cert-google-cloud-cyber',
    title: 'Google Cloud Cybersecurity Certificate',
    issuer: 'Google Cloud (Credly)',
    issuerCategory: 'cloud',
    date: 'Oct 14, 2026',
    image: '/assets/aistudio/cert-gcp_e7af34da.jpg',
    credentialId: 'Credly ID: 23437b0f-7fad-4048-94d1-32d051f90094',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'Cloud risk management, threat detection, SQL log analysis, and incident response.'
  },
  {
    id: 'cert-aptech-ethical-hacking',
    title: 'Smart Professional - Ethical Hacking',
    issuer: 'Aptech Computer Education',
    issuerCategory: 'offensive',
    date: 'Aug 2025 (Credit)',
    image: '/assets/aistudio/cert-aptech_5395fef5.jpg',
    credentialId: 'Sr No: 022379',
    verifyUrl: 'https://www.aptech-education.com/verify-student',
    summary: 'Credit-grade training in footprinting, scanning, sniffing, and penetration testing.'
  },
  {
    id: 'cert-aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    issuerCategory: 'cloud',
    date: 'Oct 11, 2026',
    image: '/assets/aistudio/cert-aws-ccp_9b68e363.jpg',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'AWS cloud architecture, shared responsibility security model, and core services.'
  },
  {
    id: 'cert-grc-elevify',
    title: 'GRC Certification (NDPC Framework)',
    issuer: 'Elevify',
    issuerCategory: 'grc',
    date: '2026 (34 Hours)',
    image: '/assets/aistudio/cert-grc_a50a8f53.jpg',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'Governance, risk, compliance, and Nigeria Data Protection (NDPR 2019) controls.'
  },
  {
    id: 'cert-thm-hacker-holidays',
    title: 'Hacker Holidays — Byte Lotus CTF',
    issuer: 'TryHackMe',
    issuerCategory: 'offensive',
    date: 'Aug 17, 2026',
    image: '/assets/aistudio/cert-thm-hacker_a8a31ec5.jpg',
    credentialId: 'Certificate ID: THM-RDQNE3PC3T',
    verifyUrl: 'https://tryhackme.com/p/Muhammedazeez770',
    summary: 'Hands-on offensive security CTF exploitation challenges.'
  },
  {
    id: 'cert-thm-love-at-first-breach',
    title: 'Love at First Breach — CTF',
    issuer: 'TryHackMe',
    issuerCategory: 'offensive',
    date: 'Feb 25, 2026',
    image: '/assets/aistudio/cert-thm-ctf_706ad167.jpg',
    credentialId: 'Certificate ID: THM-DLLIEGZZT8',
    verifyUrl: 'https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-DLLIEGZZT8.pdf',
    summary: 'Practical CTF offensive security challenges and vulnerability problem-solving.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'iam',
    title: 'Identity & Access Management (AWS & GCP)',
    howIUseIt: 'Scope custom least-privilege IAM roles, audit bindings with Policy Analyzer, and enforce Keycloak OIDC + TOTP MFA.',
    tools: ['AWS IAM', 'Google Cloud IAM', 'GCP Policy Analyzer', 'Keycloak 24', 'OAuth 2.0 / OIDC', 'TOTP MFA']
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure, Networking & Observability',
    howIUseIt: 'Architect Multi-VPC and peered networks, automate IaC with Terraform, enforce firewall rules, and track uptime & alerts in Cloud Monitoring.',
    tools: [
      'VPC Peering',
      'Multi-VPC & Multi-NIC',
      'Terraform IaC',
      'Cloud Monitoring',
      'Cloud Logging',
      'Firewall Rules',
      'Cloud Run',
      'Cloud Storage & SQL'
    ]
  },
  {
    id: 'offensive',
    title: 'Vulnerability Assessment & Ethical Hacking',
    howIUseIt: 'Run Burp Suite Pro inspections, Nmap enumeration, CVSS triage, and clear remediation reports.',
    tools: ['Burp Suite Pro', 'Nmap', 'Kali Linux', 'CVSS Scoring', 'Vulnerability Scanning', 'Reporting']
  },
  {
    id: 'grc',
    title: 'Threat Management, Governance & Compliance',
    howIUseIt: 'Apply Cyber Kill Chain triage, risk assessments, CIS benchmarks, and NDPC/NDPR privacy controls.',
    tools: ['Cyber Kill Chain', 'Risk Assessment', 'Incident Response', 'CIS Benchmarks', 'NDPC / NDPR 2019']
  }
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'aptech-instructor',
    role: 'Cybersecurity Instructor',
    organization: 'Aptech Akowonjo',
    location: 'Lagos, Nigeria',
    period: 'Mid-2025 – Present',
    type: 'Instruction & Lab Architecture',
    highlights: [
      'Teach penetration testing, ethical hacking, and network security through practical hands-on labs.',
      'Built a segmented VMware lab environment with Kali Linux, Metasploitable, and Windows VMs.',
      'Delivered modules on subnetting, MITM attacks, DNS poisoning, DoS/DDoS, phishing simulation (GoPhish, SET), and password attacks.'
    ]
  },
  {
    id: 'sardonyx-intern',
    role: 'Penetration Testing Intern',
    organization: 'Sardonyx Limited',
    location: 'Lagos, Nigeria',
    period: 'Jan 2024 – Jun 2024',
    type: 'Offensive Security & VAPT',
    highlights: [
      'Executed web application and network penetration tests across multiple partner organizations.',
      'Identified IDOR, XSS, SQL injection, weak authentication, misconfigurations, and insecure APIs.',
      'Authored structured VAPT reports detailing risk ratings and remediation steps.'
    ]
  }
];

export const TEACHING_TOPICS = [
  'AWS & GCP IAM Least-Privilege Design',
  'Keycloak Zero-Trust OIDC & MFA',
  'VPC Peering, Firewalls & Cloud Monitoring',
  'Vulnerability Assessment & Ethical Hacking'
];

export const CV_DATA = {
  roleLine: 'Security Engineer | Cloud Security | Network Security',
  locationLine: 'Ipaja Command, Lagos, Nigeria',
  summary:
    'Security engineer focused on cloud security, with a hands-on foundation in network security and offensive testing. Completed the Google Cloud Cybersecurity Certificate, Cisco Ethical Hacker & Cyber Threat Management, AWS Educate Getting Started with Security, and AWS Cloud Practitioner Essentials, and documented hands-on labs covering VPC Network Peering, Multi-VPC & Multi-NIC routing, Cloud Monitoring observability, least-privilege IAM, Zero-Trust OIDC/MFA (AuthShield 360), and incident response. Background includes a penetration testing internship at Sardonyx Limited, 100+ TryHackMe labs, and teaching penetration testing and network security at Aptech Akowonjo, alongside NDPR-aligned GRC training.',
  certificationsList: [
    'AWS Educate Getting Started with Security — Amazon Web Services (Credly), November 26, 2026',
    'Ethical Hacker — Cisco Networking Academy (Credly), November 24, 2026',
    'Cyber Threat Management — Cisco Networking Academy (Credly), November 23, 2026',
    'Google Cloud Cybersecurity Certificate — Google Cloud (Credly ID: 23437b0f-7fad-4048-94d1-32d051f90094), October 14, 2026',
    'AWS Cloud Practitioner Essentials — AWS Training & Certification, October 11, 2026',
    'GRC (Governance, Risk & Compliance) Course — Elevify, 34 hours, NDPR-aligned (2026)',
    'Break Into GRC: Mindset, Methods, Skills — SimplyCyber Academy, March 2026, 4.5 CEU hours',
    'Certified Cybersecurity Educator Professional (CCEP) — Red Team Leaders, December 2025',
    'Smart Professional – Ethical Hacking — Aptech Computer Education (Grade: Credit, Sr No: 022379), Aug/Nov 2025',
    'Vulnerability and Penetration Testing Certificate — Alison',
    'TryHackMe — 100+ labs completed, Hacker Holidays Byte Lotus CTF (Aug 2026) & Love at First Breach CTF (Feb 2026)',
    'APIsec University & PortSwigger Web Security Academy — API security, OWASP API Top 10, practical web labs'
  ],
  technicalSkillsList: [
    {
      label: 'Cloud security',
      detail:
        'Google Cloud IAM & custom roles (Policy Analyzer), AWS IAM Users & Groups, VPC Network Peering, Multi-VPC & Multi-NIC routing, Cloud Monitoring & Alerting, Security Command Center, Cloud Logging & Logs Explorer, BigQuery log analysis, Cloud Storage, Cloud SQL, Cloud Run, Backup & DR, shared responsibility'
    },
    {
      label: 'Networking',
      detail:
        'TCP/IP & OSI model, subnetting & RFC 1918 CIDR validation, VPC & subnet segmentation, stateful firewall rule design, L4/L7 load balancing, VPN & interconnect concepts, DNS, packet analysis with Wireshark and Nmap'
    },
    {
      label: 'Identity & Zero-Trust',
      detail:
        'Keycloak 24, OAuth 2.0 / OIDC, mandatory TOTP MFA, strict route-level RBAC enforcement, custom read-only audit roles'
    },
    {
      label: 'Network attack and defense',
      detail:
        'ARP spoofing & MITM labs (Bettercap, Ettercap), DNS poisoning, DoS testing (hping3, slowhttptest), with defensive countermeasures'
    },
    {
      label: 'Automation and IaC',
      detail: 'Terraform, gcloud CLI, Docker, Python, Bash, CI/CD & DevSecOps concepts'
    },
    {
      label: 'Detection and response',
      detail:
        'NIST incident response lifecycle, MITRE ATT&CK, SIEM/SOAR concepts, IoCs, evidence preservation, BCDR (RTO/RPO)'
    },
    {
      label: 'Application security',
      detail: 'OWASP Top 10, Burp Suite Pro, OWASP ZAP, SQLmap, Metasploit, VAPT reporting with CVSS'
    },
    {
      label: 'GRC',
      detail: 'Risk assessment, compliance, NDPC / NDPR 2019 awareness, audit preparation'
    }
  ],
  education: [
    {
      degree: 'Smart Professional – Ethical Hacking — Aptech Akowonjo, Lagos',
      institution: 'Awarded with grade: Credit; credential issued November 2025',
      year: 'Completed Aug 2025'
    },
    {
      degree: 'GRC (Governance, Risk & Compliance) Certification — Elevify',
      institution: '34 hours, aligned to Nigeria Data Protection Regulation (NDPR / NDPC)',
      year: 'Completed 2026'
    }
  ],
  coreCompetencies: [
    'AWS & GCP IAM Least Privilege & Policy Auditing',
    'VPC Peering, Multi-VPC Routing, Terraform & Firewall Rules',
    'Google Cloud Monitoring, Alerting & Cloud Logging',
    'Keycloak Zero-Trust OIDC, RBAC & TOTP MFA',
    'Cloud Storage, Cloud SQL & Serverless Cloud Run',
    'Ethical Hacking, Vulnerability Scanning & CVSS Triage'
  ]
};

