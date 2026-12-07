export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: readonly string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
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
  summary: string;
  pdfPath: string;
  experience: readonly ExperienceEntry[];
  skills: readonly SkillGroup[];
  education: readonly EducationEntry[];
}

export const RESUME: ResumeData = {
  name: 'Steven Dunn',
  headline: 'Software Engineer',
  location: 'United States',
  summary:
    'Software engineer focused on reliable backend systems, developer infrastructure, and pragmatic tooling. Experienced in taking ambiguous operational problems and delivering maintainable, well-tested software.',
  pdfPath: 'resume.pdf',
  experience: [
    {
      role: 'Senior Software Engineer',
      company: 'Example Systems Inc.',
      location: 'Remote',
      period: '2023 – Present',
      highlights: [
        'Led architecture and rollout of core distributed job-processing services with predictable latency and automated recovery.',
        'Built reproducible CI/CD pipelines and contract test suites that cut release verification time across backend repositories.',
        'Authored operational runbooks and observability standards improving mean time to diagnosis during incidents.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'Northstar Data Corp.',
      location: 'Austin, TX',
      period: '2020 – 2023',
      highlights: [
        'Designed and maintained Python and TypeScript services ingesting high-volume event streams into analytical stores.',
        'Reduced infrastructure overhead by profiling hot paths, simplifying deployment topology, and removing redundant queues.',
        'Mentored engineers through design reviews, code reviews, and incremental migration patterns.',
      ],
    },
    {
      role: 'Systems Engineer',
      company: 'Meridian Labs',
      location: 'Austin, TX',
      period: '2018 – 2020',
      highlights: [
        'Automated provisioning, backup verification, and release tooling across Linux production environments.',
        'Built internal diagnostics and CLI utilities used daily by engineering and support teams.',
      ],
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'TypeScript', 'Go', 'SQL', 'Bash'],
    },
    {
      category: 'Infrastructure',
      items: ['Linux', 'Docker', 'GitHub Actions', 'PostgreSQL', 'Terraform'],
    },
    {
      category: 'Practices',
      items: ['Distributed Systems', 'Automated Testing', 'Observability', 'Technical Writing'],
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'State University',
      period: '2014 – 2018',
      details: 'Focus on operating systems, databases, and distributed computing.',
    },
  ],
};

export function validateResumeData(data: ResumeData): string[] {
  const errors: string[] = [];

  if (!data.name.trim()) errors.push('Resume name cannot be empty');
  if (!data.summary.trim()) errors.push('Resume summary cannot be empty');
  if (!data.pdfPath.endsWith('.pdf')) {
    errors.push(`Resume pdfPath should point to a .pdf file: ${data.pdfPath}`);
  }

  if (data.experience.length === 0) {
    errors.push('Resume must include at least one experience entry');
  }
  for (const entry of data.experience) {
    if (!entry.role.trim()) errors.push('Experience role cannot be empty');
    if (!entry.company.trim()) errors.push(`Company cannot be empty for ${entry.role}`);
    if (!entry.period.trim()) errors.push(`Period cannot be empty for ${entry.role}`);
    if (entry.highlights.length === 0) {
      errors.push(`Experience highlights cannot be empty for ${entry.role}`);
    }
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
