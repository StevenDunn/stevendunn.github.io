export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: readonly string[];
}

export interface CertificationEntry {
  name: string;
  date: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details?: string;
}

export interface SkillGroup {
  category: string;
  items: readonly string[];
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  email: string;
  summary: string;
  pdfPath: string;
  skills: readonly SkillGroup[];
  experience: readonly ExperienceEntry[];
  earlierExperience: readonly ExperienceEntry[];
  certifications: readonly CertificationEntry[];
  education: readonly EducationEntry[];
}

export const RESUME: ResumeData = {
  name: 'Steven A. Dunn',
  headline: 'Senior Platform & DevOps Engineer',
  location: 'Madison, WI',
  email: 'stevendunn@gmail.com',
  summary:
    'Senior Platform and DevOps Engineer with 10+ years owning CI/CD, build infrastructure, and developer tooling at scale—most recently supporting the Call of Duty franchise (~6,000 build machines, 500+ developers across 6 studios). Specializes in eliminating operational bottlenecks across distributed engineering teams, now architecting Python, API, and AI-driven workflows for business clients through Wingra Works, LLC. AWS and HashiCorp Terraform certified, with production AWS/IaC experience and ongoing work in Kubernetes.',
  pdfPath: 'resume.pdf',
  skills: [
    {
      category: 'Platform Engineering & DevOps',
      items: [
        'CI/CD (Jenkins, GitHub Actions)',
        'Version Control (Git, Perforce)',
        'Release Engineering',
        'Observability (Grafana)',
      ],
    },
    {
      category: 'Cloud & Infrastructure',
      items: [
        'AWS (IAM, EC2, S3, VPC, Lambda)',
        'Terraform',
        'Docker',
        'Kubernetes (EKS)',
        'Linux',
        'Windows',
      ],
    },
    {
      category: 'Programming & Data',
      items: ['Python', 'Go', 'Bash', 'PowerShell', 'SQL (PostgreSQL)'],
    },
    {
      category: 'AI',
      items: ['Claude Code', 'LLM APIs'],
    },
  ],
  experience: [
    {
      role: 'Founder & Technical Consultant',
      company: 'Wingra Works, LLC',
      location: 'Madison, WI',
      period: 'December 2026 – Present',
      highlights: [
        'Architecting automated analytics pipelines and workflow tooling (Python, API integrations, AI-assisted processes) for Executive Podcast Solutions.',
      ],
    },
    {
      role: 'Senior Build Engineer (CI/CD, Platform Engineering, & Developer Infrastructure)',
      company: 'Raven Software / Activision Blizzard King / Microsoft',
      location: 'Middleton, WI',
      period: 'June 2020 – July 2025',
      highlights: [
        "Scaled and maintained CI/CD and build infrastructure across Raven's 800-machine build farm (150+ developers within a ~6,000-machine, 6-studio franchise farm).",
        'Co-owned release and packaging pipelines for 7 Call of Duty titles across PC, PlayStation, and Xbox (Black Ops Cold War, Modern Warfare II/III, Black Ops 6/7, and Warzone).',
        'Wrote the studio pipeline integration code for a build-metadata service covering every Raven build, enabling QA, producers, and developers to auto-subscribe to verified build channels.',
        'Owned build artifact retention for Raven—reclaiming hundreds of terabytes of studio storage—and coordinated franchise-wide archiving policies with Infinity Ward, initiating a cross-studio effort to package historical builds for on-demand execution.',
        "Built containerized GitHub Actions pipelines (Docker) to ingest package and asset-size telemetry into a franchise-wide Databricks analytics system, helping keep titles within Sony's and Microsoft's strict package size limits.",
        "Led Raven's technical capacity and cost scoping for the planned co-ownership of Warzone Mobile, partnering with Beenox developers to model build-farm expansion requirements.",
        'Partnered with studio IT and cross-studio teams on infrastructure requirements, hardware audits, and build-farm provisioning.',
        'Trained and onboarded 3 junior engineers; delivered studio talks to ~50 developers on the build-metadata service and linter/changelist formatter, with the metadata talk later repurposed by Sledgehammer Games.',
      ],
    },
    {
      role: 'DevOps Architect',
      company: 'Johnson Health Tech',
      location: 'Cottage Grove, WI',
      period: 'September 2019 – June 2020',
      highlights: [
        'Architected AWS networking (VPC) and Lambda infrastructure via Terraform and built live and on-demand class streaming pipelines on AWS Media Services (MediaLive, MediaConvert) for a next-generation connected fitness product.',
        'Served as designated backup engineer for a business-critical AWS EKS IoT platform ingesting connected exercise equipment telemetry, focusing on operational readiness and runbooks.',
        'Authored engineering standards and documentation for unit testing and developer tooling during a company-wide Agile transformation.',
        'Acted as technical liaison to SaaS and media-streaming vendors, supporting contract negotiations and pricing evaluations.',
        'Selected to lead DevOps for a planned engineering expansion in Taiwan and China; initiated on-site setup in Taichung before COVID-19 halted the initiative.',
      ],
    },
    {
      role: 'Technology Programmer (DevOps & Platform Engineering)',
      company: 'Human Head Studios',
      location: 'Madison, WI',
      period: 'July 2015 – April 2019',
      highlights: [
        "Managed the studio's Jenkins build cluster and Python/batch automation; audited the pipeline to eliminate a redundant local-to-remote file transfer, cutting studio upload times from 3 hours to 15 minutes.",
        'Administered AWS (EC2, S3) and Linux game-server infrastructure for Survived By and the unreleased title Corsairs, and built a C# prototype backend (deployments, PostgreSQL, game-server communications) for Survived By.',
        'Co-administered Perforce (one of two active admins), writing pre-submit triggers to enforce linting and automated tests while managing large merges and Unreal Engine integrations.',
        'Supported release engineering, API integrations, deployments, and Unreal administration on Rune, and assisted with game-server engineering for the PlayStation 4 port of Dungeon Defenders 2.',
      ],
    },
  ],
  earlierExperience: [
    {
      role: 'Agile Consultant',
      company: 'Pillar Technology',
      location: 'Des Moines, IA',
      period: '2012 – 2013',
      highlights: [
        "Built Qt software for John Deere vehicle systems on a pair-programming team that posted the project's best performance and reliability metrics.",
      ],
    },
    {
      role: 'Full-Stack Software Engineer',
      company: 'Lyrical Labs, LLC',
      location: 'Iowa City, IA',
      period: '2012',
      highlights: [
        'Built AWS video storage and processing pipelines and the web app around them; optimized low-level video compression code.',
      ],
    },
    {
      role: 'Computer Programmer & Research Assistant',
      company: 'MRI Research Facility, University of Iowa Hospitals and Clinics',
      location: 'Iowa City, IA',
      period: '2008 – 2011',
      highlights: [
        'Wrote an open-source C++ MRI segmentation tool and contributed to brain morphology analysis software.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Rockwell Collins',
      location: 'Cedar Rapids, IA',
      period: '2005 – 2007',
      highlights: [
        'Built GPS spoofing software used to test military GPS hardware.',
      ],
    },
  ],
  certifications: [
    {
      name: 'Terraform Associate (004)',
      date: 'January 2026',
    },
    {
      name: 'AWS Certified AI Practitioner',
      date: 'June 2026',
    },
    {
      name: 'AWS Certified Cloud Practitioner',
      date: 'July 2026',
    },
  ],
  education: [
    {
      degree: 'B.A. in Computer Science',
      institution: 'University of Iowa',
      location: 'Iowa City, IA',
      period: '2001 – 2005',
    },
  ],
};

function validateExperienceList(
  entries: readonly ExperienceEntry[],
  sectionLabel: string,
  errors: string[],
): void {
  for (const entry of entries) {
    if (!entry.role.trim()) errors.push(`${sectionLabel} role cannot be empty`);
    if (!entry.company.trim()) errors.push(`Company cannot be empty for ${entry.role}`);
    if (!entry.period.trim()) errors.push(`Period cannot be empty for ${entry.role}`);
    if (entry.highlights.length === 0) {
      errors.push(`${sectionLabel} highlights cannot be empty for ${entry.role}`);
    }
  }
}

export function validateResumeData(data: ResumeData): string[] {
  const errors: string[] = [];

  if (!data.name.trim()) errors.push('Resume name cannot be empty');
  if (!data.summary.trim()) errors.push('Resume summary cannot be empty');
  if (!data.pdfPath.endsWith('.pdf')) {
    errors.push(`Resume pdfPath should point to a .pdf file: ${data.pdfPath}`);
  }

  if (data.skills.length === 0) {
    errors.push('Resume must include at least one skill group');
  }
  for (const group of data.skills) {
    if (!group.category.trim()) errors.push('Skill category cannot be empty');
    if (group.items.length === 0) {
      errors.push(`Skill items cannot be empty for ${group.category}`);
    }
  }

  if (data.experience.length === 0) {
    errors.push('Resume must include at least one experience entry');
  }
  validateExperienceList(data.experience, 'Experience', errors);
  validateExperienceList(data.earlierExperience, 'Earlier experience', errors);

  for (const cert of data.certifications) {
    if (!cert.name.trim()) errors.push('Certification name cannot be empty');
    if (!cert.date.trim()) errors.push(`Certification date cannot be empty for ${cert.name}`);
  }

  if (data.education.length === 0) {
    errors.push('Resume must include at least one education entry');
  }
  for (const edu of data.education) {
    if (!edu.degree.trim()) errors.push('Education degree cannot be empty');
    if (!edu.institution.trim()) errors.push('Education institution cannot be empty');
    if (!edu.period.trim()) errors.push('Education period cannot be empty');
  }

  return errors;
}
