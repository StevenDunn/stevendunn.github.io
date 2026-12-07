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
    title: 'Systems & Backend Architecture',
    summary:
      'Designing durable services, predictable data pipelines, and clear operational boundaries with minimal moving parts.',
  },
  {
    title: 'Developer Tooling & Automation',
    summary:
      'Building fast feedback loops—automated testing, reproducible CI/CD pipelines, and ergonomic CLI workflows.',
  },
  {
    title: 'Reliability & Observability',
    summary:
      'Instrumenting software so failure modes are legible, debugging is calm, and incident recovery is repeatable.',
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
  {
    name: 'Systems Engineering Notes',
    status: 'ongoing',
    description:
      'Long-form essays and working code samples exploring distributed systems patterns, Python internals, and pragmatic DevOps.',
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
