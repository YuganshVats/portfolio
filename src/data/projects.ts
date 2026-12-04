/**
 * PLACEHOLDER PROJECTS
 * These are layout samples so the portfolio can be previewed.
 * They are not claims about shipped work, clients, or results.
 * Replace every field — and the images in /public/images — with your own.
 * `github` and `live` are optional. Buttons render only when a URL is set.
 */

export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  overview: string;
  features: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  gallery: { src: string; alt: string; width: number; height: number }[];
  github?: string;
  live?: string;
  /** Present only on images that also sit inside the hero headline. */
  hero?: { rotation: number; radius: number };
  frameClass: string;
  spanClass: string;
};

export const projects: Project[] = [
  {
    slug: "northline",
    number: "01",
    title: "Northline",
    category: "Concept",
    year: "Sample",
    summary: "An editorial reading layout. Sample only — replace with a real project.",
    overview:
      "A placeholder study for a long-form reading page: a large title, a narrow measure, and images that sit in the text instead of above it. Swap this copy for what you actually built.",
    features: [
      "Sample feature — describe a real part of the project.",
      "Sample feature — what someone can do with it.",
      "Sample feature — a constraint you designed around.",
    ],
    tech: ["TypeScript", "React", "CSS"],
    image: "/images/project-01.jpg",
    imageAlt: "Sample architectural photograph used as a project stand-in",
    width: 1600,
    height: 1100,
    gallery: [
      {
        src: "/images/project-01.jpg",
        alt: "Sample architectural photograph",
        width: 1600,
        height: 1100,
      },
      {
        src: "/images/scrap-campus.jpg",
        alt: "Sample corridor photograph",
        width: 1100,
        height: 1400,
      },
    ],
    hero: { rotation: 4, radius: 18 },
    frameClass: "h-[58vw] md:h-[440px]",
    spanClass: "md:col-span-7",
  },
  {
    slug: "field-notes",
    number: "02",
    title: "Field Notes",
    category: "Concept",
    year: "Sample",
    summary: "A personal archive interface. Sample only — replace with a real project.",
    overview:
      "A placeholder for a quiet archive: entries, dates, and a way to move through them without noise. Replace the story with yours.",
    features: [
      "Sample feature — how the archive is organized.",
      "Sample feature — how an entry opens.",
      "Sample feature — what you left out on purpose.",
    ],
    tech: ["React", "TypeScript"],
    image: "/images/project-03.jpg",
    imageAlt: "Sample photograph of a concrete building",
    width: 1000,
    height: 1400,
    gallery: [
      {
        src: "/images/project-03.jpg",
        alt: "Sample concrete architecture",
        width: 1000,
        height: 1400,
      },
      {
        src: "/images/scrap-paper.jpg",
        alt: "Sample photograph of paper on a desk",
        width: 1100,
        height: 1400,
      },
    ],
    hero: { rotation: -6, radius: 16 },
    frameClass: "h-[78vw] md:h-[520px]",
    spanClass: "md:col-span-5",
  },
  {
    slug: "signal-room",
    number: "03",
    title: "Signal Room",
    category: "Concept",
    year: "Sample",
    summary: "A calm dashboard concept. Sample only — replace with a real project.",
    overview:
      "A placeholder for a tool that shows a few signals clearly instead of every chart at once. Describe the real product when you have one.",
    features: [
      "Sample feature — the primary view.",
      "Sample feature — how filters behave.",
      "Sample feature — an empty state you designed.",
    ],
    tech: ["TypeScript", "Node.js"],
    image: "/images/project-02.jpg",
    imageAlt: "Sample photograph of a laptop on a wooden desk",
    width: 1600,
    height: 1100,
    gallery: [
      {
        src: "/images/project-02.jpg",
        alt: "Sample desk photograph",
        width: 1600,
        height: 1100,
      },
      {
        src: "/images/scrap-desk.jpg",
        alt: "Sample workspace photograph",
        width: 1200,
        height: 1500,
      },
    ],
    hero: { rotation: 3, radius: 20 },
    frameClass: "h-[52vw] md:h-[360px]",
    spanClass: "md:col-span-5",
  },
  {
    slug: "paperweight",
    number: "04",
    title: "Paperweight",
    category: "Study",
    year: "Sample",
    summary: "A typography study. Sample only — replace with a real project.",
    overview:
      "A placeholder study about type size, measure, and contrast on a near-black page. Replace it with work you want to show.",
    features: [
      "Sample feature — the type ramp.",
      "Sample feature — how captions are handled.",
    ],
    tech: ["CSS", "HTML"],
    image: "/images/project-05.jpg",
    imageAlt: "Sample still-life photograph of a camera",
    width: 1400,
    height: 1400,
    gallery: [
      {
        src: "/images/project-05.jpg",
        alt: "Sample camera still life",
        width: 1400,
        height: 1400,
      },
      {
        src: "/images/scrap-objects.jpg",
        alt: "Sample object photograph",
        width: 1200,
        height: 1400,
      },
    ],
    frameClass: "h-[56vw] md:h-[400px]",
    spanClass: "md:col-span-7",
  },
  {
    slug: "after-hours",
    number: "05",
    title: "After Hours",
    category: "Study",
    year: "Sample",
    summary: "A night-mode interface study. Sample only — replace with a real project.",
    overview:
      "A placeholder about designing for dark screens: contrast, borders, and where white is allowed to shout. Not a shipped product.",
    features: [
      "Sample feature — color decisions.",
      "Sample feature — focus states.",
    ],
    tech: ["React", "Tailwind CSS"],
    image: "/images/project-04.jpg",
    imageAlt: "Sample night city photograph",
    width: 1600,
    height: 1100,
    gallery: [
      {
        src: "/images/project-04.jpg",
        alt: "Sample night city",
        width: 1600,
        height: 1100,
      },
      {
        src: "/images/scrap-night.jpg",
        alt: "Sample night photograph",
        width: 1200,
        height: 1500,
      },
    ],
    frameClass: "h-[64vw] md:h-[420px]",
    spanClass: "md:col-span-4",
  },
  {
    slug: "common-room",
    number: "06",
    title: "Common Room",
    category: "Concept",
    year: "Sample",
    summary: "A community page concept. Sample only — replace with a real project.",
    overview:
      "A placeholder for a shared space online: a name, a few rooms, and a way to know who is around. Replace with something you built.",
    features: [
      "Sample feature — how a room is represented.",
      "Sample feature — what a new person sees first.",
    ],
    tech: ["JavaScript", "Firebase"],
    image: "/images/project-06.jpg",
    imageAlt: "Sample photograph of a campus building exterior",
    width: 1400,
    height: 1000,
    gallery: [
      {
        src: "/images/project-06.jpg",
        alt: "Sample campus exterior",
        width: 1400,
        height: 1000,
      },
      {
        src: "/images/scrap-friends.jpg",
        alt: "Sample photograph of people from behind",
        width: 1400,
        height: 1000,
      },
    ],
    frameClass: "h-[52vw] md:h-[380px]",
    spanClass: "md:col-span-8",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.hero);
}
