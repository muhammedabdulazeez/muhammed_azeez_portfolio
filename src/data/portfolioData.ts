export interface Project {
  id: string;
  title: string;
  category: 'cloud' | 'iam' | 'infrastructure';
  categoryLabel: string;
  problem: string;
  whatIDid: string;
  result: string;
  toolsUsed: string[];
  githubUrl: string;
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

export const PERSONAL_INFO = {
  name: 'Muhammed Abdulazeez',
  fullName: 'Muhammed Oluwatimileyin Abdulazeez',
  role: 'Cloud Security Analyst · IAM & Ethical Hacking Specialist',
  headline: 'Eliminating cloud misconfigurations, over-privileged access, and authentication gaps before attackers exploit them.',
  bio: 'I help engineering and security teams lock down AWS and Google Cloud environments by replacing broad permissions with least-privilege IAM roles, isolating networks behind strict VPC firewalls, securing storage buckets and SQL instances, and enforcing Zero-Trust MFA/OIDC authentication. Certified across Cisco Ethical Hacker, Cisco Cyber Threat Management, AWS Educate Security, Google Cloud Cybersecurity, and Aptech Ethical Hacking (Credit), I am ready to contribute immediately in Full-Time, Junior Security, Penetration Testing, or Internship roles.',
  email: 'muhammedabdulazeez770@gmail.com',
  obfuscatedEmail: 'muhammed [at] medxploit.sec',
  location: 'Lagos, Nigeria · Open to Remote & Relocation',
  availability: 'Open for Work · Full-Time, Junior Roles & Internships',
  githubProfile: 'https://github.com/muhammedabdulazeez',
  githubProjects: 'https://github.com/muhammedabdulazeez/projects',
  linkedin: 'https://www.linkedin.com/in/timi-azeez36/',
  twitter: 'https://x.com/Medxploit',
  medium: 'https://medium.com/@muhammedabdulazeez770',
  tryhackme: 'https://tryhackme.com/p/Muhammedazeez770',
  credly: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
  stats: [
    { label: 'GitHub Security Projects', value: '7' },
    { label: 'Verified Credentials', value: '9' },
    { label: 'Cloud Platforms', value: 'AWS & GCP' },
    { label: 'Work Availability', value: 'Immediate' },
  ]
};

export const PROBLEMS_I_SOLVE: ProblemSolution[] = [
  {
    problem: 'Over-privileged cloud users and wildcard IAM policies',
    solution: 'Design custom least-privilege AWS & GCP IAM roles, group policies, and audit bindings via Policy Analyzer.',
    impact: 'Prevents lateral movement and unauthorized privilege escalation.'
  },
  {
    problem: 'Exposed compute instances, databases, and open ports',
    solution: 'Segment VPC subnets, restrict ingress via target-tagged firewall rules, and inspect ALLOWED/DROPPED traffic logs.',
    impact: 'Blocks unauthorized network probes and shrinks external attack surface.'
  },
  {
    problem: 'Weak application logins vulnerable to credential stuffing',
    solution: 'Deploy centralized Keycloak OIDC authentication with mandatory TOTP MFA and strict route-level RBAC.',
    impact: 'Separates identity security from app logic and enforces strict access control.'
  },
  {
    problem: 'Unverified web endpoints, storage buckets, and container apps',
    solution: 'Configure Cloud Storage/SQL access controls, run containerized services safely on Cloud Run, and test apps.',
    impact: 'Eliminates common cloud data exposure and deployment flaws early.'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'authshield-360',
    title: 'AuthShield 360 — Zero-Trust IAM & OIDC Portal',
    category: 'iam',
    categoryLabel: 'Zero-Trust IAM',
    problem: 'Applications relying on basic local password checks without MFA or role gates expose sensitive endpoints to credential stuffing and unauthorized privilege access.',
    whatIDid: 'Deployed Keycloak 24 inside Docker paired with a Flask Relying Party application, configuring OIDC authorization code flow, mandatory TOTP QR code enrollment, and strict RBAC route decorators.',
    result: 'Verified role isolation in testing: authorized accounts received 200 OK on permitted pages while unauthorized student access to /grades returned 403 Forbidden.',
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
    problem: 'Broad predefined roles such as Editor or Viewer grant compliance reviewers excess write or cross-resource permissions that violate least privilege.',
    whatIDid: 'Engineered a scoped custom IAM role ("Audit Team Reviewer"), bound it strictly to auditor principals, and ran Policy Analyzer queries to inspect effective access across project resources.',
    result: 'Verified via Policy Analyzer that auditor accounts held exact read-only review access with zero unnecessary permissions.',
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
    problem: 'Default or overly permissive VPC firewall rules leave compute instances exposed to external port scanning, SSH brute-force probes, and unmonitored traffic.',
    whatIDid: 'Implemented custom stateful VPC ingress rules scoped strictly by network target tags and enabled firewall logging to query ALLOWED vs DROPPED packet dispositions in Cloud Logging.',
    result: 'Blocked unauthorized traffic on non-permitted ports while isolating tagged workloads and verifying packet drops in Cloud Logging.',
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
    problem: 'Assigning inline permissions directly to individual AWS IAM users creates permission sprawl, inconsistent access reviews, and accidental over-privileging.',
    whatIDid: 'Structured IAM users into role-aligned IAM groups, attached scoped managed permission policies, enforced least-privilege boundaries, and validated access behavior across test accounts.',
    result: 'Eliminated direct user-level policy sprawl by standardizing group-based access management aligned with AWS security best practices.',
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
    problem: 'Flat cloud networks allow workloads across tiers to communicate unrestrictedly, increasing lateral movement risk if one instance is compromised.',
    whatIDid: 'Provisioned custom VPC networks with regional subnet segmentation, internal IP routing controls, and verified cross-subnet connectivity and isolation.',
    result: 'Established clean network segmentation separating workloads by subnet CIDR boundaries and routing rules.',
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
    problem: 'Misconfigured object storage buckets and unmanaged database instances are leading causes of accidental public data leaks in cloud environments.',
    whatIDid: 'Provisioned Cloud Storage buckets and Cloud SQL relational instances, configured access controls, connected application workloads safely, and verified data persistence boundaries.',
    result: 'Delivered isolated storage and managed database configurations with controlled access rules separating public and backend tiers.',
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
    problem: 'Managing raw VM servers for web services increases OS patching overhead and widens host-level attack surfaces.',
    whatIDid: 'Built and containerized a web service via Cloud Build and deployed it to serverless Google Cloud Run with scoped IAM invocation controls and automated scaling.',
    result: 'Eliminated host OS maintenance while running an isolated, HTTPS-enforced containerized endpoint.',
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
    summary: 'Demonstrated ability to apply AWS Identity and Access Management (AWS IAM) and foundational AWS cloud security services.'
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
    summary: 'Scoping, executing, and reporting vulnerability assessments, exploiting network and application flaws, and pentesting methodology.'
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
    summary: 'CVSS scoring, Cyber Kill Chain, risk management, governance, security assessments, disaster recovery, and incident response.'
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
    summary: 'Cloud security risk management, threat detection, SQL telemetry analysis, and incident response across Google Cloud.'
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
    summary: 'Credit-grade training covering footprinting, network sniffing, vulnerability scanning, and penetration testing.'
  },
  {
    id: 'cert-aws-cloud-practitioner',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    issuerCategory: 'cloud',
    date: 'Oct 11, 2026',
    image: '/assets/aistudio/cert-aws-ccp_9b68e363.jpg',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'Core AWS cloud infrastructure, shared responsibility security model, and architectural best practices.'
  },
  {
    id: 'cert-grc-elevify',
    title: 'GRC Certification (NDPC Framework)',
    issuer: 'Elevify',
    issuerCategory: 'grc',
    date: '2026 (34 Hours)',
    image: '/assets/aistudio/cert-grc_a50a8f53.jpg',
    verifyUrl: 'https://www.credly.com/users/muhammed-abdul-azeez.4c97459e',
    summary: 'Governance, Risk, Compliance, and Nigeria Data Protection (NDPR 2019) privacy controls.'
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
    summary: 'Completed offensive security exploitation challenges in the TryHackMe Hacker Holidays Byte Lotus event.'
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
    summary: 'Solved real-world offensive security CTF challenges and practical vulnerability problem-solving scenarios.'
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'iam',
    title: 'Identity & Access Management (AWS & GCP)',
    howIUseIt: 'Replace wildcard policies with custom least-privilege roles, structure AWS IAM users into scoped groups, verify access via Policy Analyzer, and enforce Keycloak OIDC + TOTP MFA.',
    tools: ['AWS IAM', 'Google Cloud IAM', 'GCP Policy Analyzer', 'Keycloak 24', 'OAuth 2.0 / OIDC', 'TOTP MFA']
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure & Network Defense',
    howIUseIt: 'Design custom VPC subnets, restrict ingress traffic using target-tagged firewall rules, inspect Cloud Logging drops, and deploy secure containerized services on Cloud Run.',
    tools: ['GCP VPC', 'Firewall Rules', 'Cloud Logging', 'Cloud Run', 'Cloud Storage', 'Cloud SQL']
  },
  {
    id: 'offensive',
    title: 'Vulnerability Assessment & Ethical Hacking',
    howIUseIt: 'Scope targets, run Burp Suite Pro manual request inspection and vulnerability scans, evaluate exploitability with CVSS, and write clear remediation guidance.',
    tools: ['Burp Suite Pro', 'Nmap', 'Kali Linux', 'CVSS Scoring', 'Vulnerability Scanning', 'Reporting']
  },
  {
    id: 'grc',
    title: 'Threat Management, Governance & Compliance',
    howIUseIt: 'Apply the Cyber Kill Chain and risk management frameworks to prioritize findings, align systems with CIS benchmarks, and support NDPC / NDPR data privacy controls.',
    tools: ['Cyber Kill Chain', 'Risk Assessment', 'Incident Response', 'CIS Benchmarks', 'NDPC / NDPR 2019']
  }
];

export const TEACHING_TOPICS = [
  'AWS & GCP IAM Least-Privilege Policy Design',
  'Keycloak Zero-Trust OIDC & Multi-Factor Authentication',
  'VPC Firewall Hardening & Network Traffic Inspection',
  'Vulnerability Assessment & Ethical Hacking Fundamentals'
];

export const CV_DATA = {
  summary: 'Cloud Security Analyst and Ethical Hacker focused on fixing cloud misconfigurations, enforcing least-privilege IAM across AWS and GCP, hardening VPC network boundaries, and deploying Zero-Trust authentication (Keycloak OIDC/MFA). Certified via Cisco (Ethical Hacker & Cyber Threat Management), AWS Educate Security, Google Cloud Cybersecurity, and Aptech Ethical Hacking (Credit).',
  education: [
    {
      degree: 'Smart Professional - Ethical Hacking (Credit Grade)',
      institution: 'Aptech Computer Education',
      year: '2025'
    },
    {
      degree: 'GRC Certification (34 Hours)',
      institution: 'Elevify / NDPC Framework',
      year: '2026'
    }
  ],
  coreCompetencies: [
    'AWS & GCP IAM Least Privilege & Policy Auditing',
    'VPC Network Segmentation, Firewall Rules & Logging',
    'Keycloak Zero-Trust OIDC, RBAC & TOTP MFA',
    'Cloud Storage, Cloud SQL & Serverless Cloud Run',
    'Ethical Hacking, Vulnerability Scanning & CVSS Triage',
    'Cyber Threat Management, Incident Response & NDPC GRC'
  ]
};
