export interface FocusArea {
  title: string;
  summary: string;
}

export interface ProjectItem {
  name: string;
  status: string;
  description: string;
  href?: string;
}

export const ABOUT_PARAGRAPHS: readonly string[] = [
  'I am Steven Dunn, a software engineer interested in reliable systems, clear technical writing, and simple tools that hold up under real-world load.',
  'Over the years I have worked across backend services, developer infrastructure, and production operations. I prefer boring, inspectable architectures over unnecessary abstraction and spend much of my time refining workflows so small teams can ship with confidence.',
] as const;

export const FOCUS_AREAS: readonly FocusArea[] = [
  {
    title: 'Build Infrastructure & Release Engineering',
    summary:
      'Scaling CI/CD pipelines, multi-platform packaging, and artifact retention across large distributed teams—using GitHub Actions, Git, and Perforce to keep builds fast and predictable.',
  },
  {
    title: 'Cloud Infrastructure & IaC',
    summary:
      'Designing and operating AWS environments with Terraform and Docker, alongside ongoing work in Kubernetes and Linux/Windows administration.',
  },
  {
    title: 'Developer Tooling & Bottleneck Removal',
    summary:
      'Auditing engineering workflows to cut friction and slow feedback loops—from pre-submit triggers, linters, and build-metadata services to package telemetry pipelines and operational runbooks.',
  },
  {
    title: 'Python Automation & AI-Assisted Workflows',
    summary:
      'Building automated analytics pipelines, API integrations, and pragmatic LLM-assisted tooling (Python, SQL, Claude Code, LLM APIs) for business clients through Wingra Works, LLC.',
  },
] as const;

export const CURRENT_PROJECTS: readonly ProjectItem[] = [
  {
    name: 'stevendunn.github.io',
    status: 'active',
    description:
      'This site—a fast, Markdown-driven technical notebook built with Astro 7, vanilla CSS, and zero client-side frameworks.',
    href: 'https://github.com/StevenDunn/stevendunn.github.io',
  },
] as const;

export function validateAboutContent(
  paragraphs: readonly string[],
  focusAreas: readonly FocusArea[],
  projects: readonly ProjectItem[],
): string[] {
  const errors: string[] = [];

  if (paragraphs.length === 0) {
    errors.push('About page requires at least one background paragraph');
  }
  paragraphs.forEach((p, idx) => {
    if (!p.trim()) errors.push(`Empty background paragraph at index ${idx}`);
  });

  if (focusAreas.length === 0) {
    errors.push('About page requires at least one technical focus area');
  }
  for (const area of focusAreas) {
    if (!area.title.trim()) errors.push('Focus area title cannot be empty');
    if (!area.summary.trim()) errors.push(`Focus area summary empty for ${area.title}`);
  }

  if (projects.length === 0) {
    errors.push('About page requires at least one current project');
  }
  for (const project of projects) {
    if (!project.name.trim()) errors.push('Project name cannot be empty');
    if (!project.status.trim()) errors.push(`Project status empty for ${project.name}`);
    if (!project.description.trim()) {
      errors.push(`Project description empty for ${project.name}`);
    }
    if (project.href && !/^(https:\/\/|\/)/i.test(project.href)) {
      errors.push(`Invalid project href for ${project.name}: ${project.href}`);
    }
  }

  return errors;
}
