export interface NavigationItem {
  href: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  first: boolean;
  achievements: string[];
}

export interface SkillTag {
  label: string;
  emphasized: boolean;
}

export interface SkillGroup {
  eyebrow: string;
  title: string;
  description: string;
  tags: SkillTag[];
  note?: string;
  noteMetric?: string;
  featured: boolean;
  tabletSpan?: string;
  desktopSpan: string;
}

export const contact = {
  email: "jan@jan4859.com",
  emailHref: "mailto:jan@jan4859.com",
  linkedIn:
    "https://www.linkedin.com/in/juan-jose-diaz-hurtado-b13140182",
};

export const navigation: NavigationItem[] = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
];

export const experience: ExperienceItem[] = [
  {
    company: "Ximdex",
    role: "Full Stack Developer",
    period: "July 2023 to July 2025",
    location: "Remote",
    first: true,
    achievements: [
      "Led delivery of education platforms, including APIs, SaaS tools and CDN services.",
      "Moved critical processes from PHP to Rust, cutting API responses from 500 ms to under 50 ms and server resource use by 50%.",
      "Modernized legacy code, improved team workflows and mentored junior developers.",
    ],
  },
  {
    company: "Cargestion",
    role: "Backend Developer",
    period: "March 2021 to November 2022",
    location: "Málaga",
    first: false,
    achievements: [
      "Helped build and maintain a B2B SaaS and API platform used by 140+ car rental agencies across Europe.",
      "Fixed major bugs and supported clients directly, helping cut support tickets by up to 80%.",
      "Worked with product and DevOps on performance and stability.",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    eyebrow: "01 // BACKEND & SYSTEMS",
    title: "Backend & Data Architecture",
    description:
      "Building high-performance APIs, relational schemas, and scalable services.",
    tags: [
      { label: "PHP", emphasized: true },
      { label: "Laravel", emphasized: true },
      { label: "Rust", emphasized: true },
      { label: "MySQL", emphasized: false },
      { label: "Redis", emphasized: false },
    ],
    note: "PHP-to-Rust migrations · API response times down to",
    noteMetric: "<50ms",
    featured: true,
    desktopSpan: "lg:col-span-7",
  },
  {
    eyebrow: "02 // FRONTEND & UI",
    title: "Frontend & Interfaces",
    description: "Static-first web builds and interactive components.",
    tags: [
      { label: "JavaScript", emphasized: false },
      { label: "TypeScript", emphasized: false },
      { label: "React", emphasized: false },
      { label: "Astro", emphasized: false },
      { label: "CSS", emphasized: false },
      { label: "Tailwind CSS", emphasized: false },
    ],
    featured: false,
    desktopSpan: "lg:col-span-5",
  },
  {
    eyebrow: "03 // QUALITY",
    title: "Testing",
    description: "Automated test suites & TDD.",
    tags: [
      { label: "PHPUnit", emphasized: false },
      { label: "Pest", emphasized: false },
    ],
    note: "Unit & integration coverage.",
    featured: false,
    desktopSpan: "lg:col-span-4",
  },
  {
    eyebrow: "04 // INFRASTRUCTURE",
    title: "DevOps & CI/CD",
    description: "Containerization & automated delivery.",
    tags: [
      { label: "Docker", emphasized: false },
      { label: "GitHub Actions", emphasized: false },
      { label: "GitLab CI/CD", emphasized: false },
    ],
    note: "Continuous delivery pipelines.",
    featured: false,
    desktopSpan: "lg:col-span-4",
  },
  {
    eyebrow: "05 // WORKFLOW",
    title: "Workflow & Tools",
    description: "Agile processes & version control.",
    tags: [
      { label: "Git", emphasized: false },
      { label: "Jira", emphasized: false },
      { label: "GitHub", emphasized: false },
    ],
    note: "Structured delivery & pull requests.",
    featured: false,
    tabletSpan: "md:col-span-2",
    desktopSpan: "lg:col-span-4",
  },
];
