export type Project = {
  slug: string;
  title: string;
  org: string;
  kind: string;
  gist: string;
  image: string;
  imageAlt: string;
  gallery?: { src: string; alt: string; caption: string }[];
  problem: string;
  built: string[];
  stack: string[];
  result: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "buildtrack",
    title: "BuildTrack",
    org: "Editco Media",
    kind: "Construction SaaS · AI Cost Intelligence",
    gist: "AI platform for construction teams — budgets, inventory, procurement and progress in one place. 1st place at NIAT TakeOver 2026, covered by national press.",
    image: "/images/press/press-city.jpg",
    imageAlt: "BuildTrack team with Sid's Farm and NIAT leaders at TakeOver 2026",
    gallery: [
      { src: "/images/press/press-dc.jpg", alt: "BuildTrack team receiving recognition on stage", caption: "Deccan Chronicle coverage — TakeOver 2026 stage" },
      { src: "/images/press/sakshi.png", alt: "Sakshi newspaper clipping of NIAT TakeOver 2026 award ceremony", caption: "Sakshi newspaper clipping — award ceremony" },
    ],
    problem:
      "Real-estate and construction teams were losing clarity across projects. Budgets, plans, inventory and progress lived in scattered tools, so owners had no single view of what was happening on site.",
    built: [
      "AI-powered construction cost intelligence for people management, inventory, procurement and operations.",
      "Real-time project monitoring so property owners and NRIs can follow progress without chasing updates.",
      "A pitch-ready product taken from idea to a working business — 120+ clients on the platform, not a prototype.",
    ],
    stack: ["Next.js", "AI Analytics", "SaaS", "Product Strategy"],
    result:
      "1st place in the BRAVE Startup Programme at NIAT TakeOver 2026, praise from Mivi and Sid's Farm founders, an international industry trip, and coverage in Deccan Chronicle, City Air News, Construction World, Financial Express and Dailyhunt / Sakshi.",
    live: "https://www.editcomedia.com/work/buildtrack",
  },
  {
    slug: "hazel-india",
    title: "Hazel India",
    org: "Editco Media",
    kind: "Web · Facility Management",
    gist: "Photographic, scroll-driven marketing site for an AI-native green facility management company. Built with Next.js, live on Vercel.",
    image: "/images/projects/hazel-hero.jpg",
    imageAlt: "Hazel India website hero — green facility management",
    problem:
      "Hazel India needed a site that felt like the service: green, photographic and credible to facility buyers — not a generic corporate template.",
    built: [
      "Scroll-driven marketing site with photography as the primary material, graded to one consistent treatment.",
      "Soft and technical IFM services presented in one clear story, with a hero that leads with the audit offer.",
      "Fluid type scale and scroll-linked motion that degrades cleanly on touch devices.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    result: "Live client site for Hazel India, shipped through Editco Media.",
    github: "https://github.com/dpka2206/hazelindia-by-editco",
    live: "https://hazelindia-by-editco.vercel.app",
  },
  {
    slug: "dentin-oral-experts",
    title: "Dentin Oral Experts",
    org: "Editco Media",
    kind: "Web · Booking · SEO",
    gist: "Dental clinic website where booking is the homepage job — appointments land on the calendar without phone tag. Next.js, live on Vercel.",
    image: "/images/projects/dentin1.jpg",
    imageAlt: "Dentin Oral Experts website homepage with booking",
    problem:
      "Patients needed a clear path to book — not a brochure site. Calls and walk-ins were carrying too much of the load for the clinic.",
    built: [
      "Homepage booking flow that opens a calendar booking instead of a contact form.",
      "Appointments that land directly on Google Calendar for the clinic team.",
      "Local SEO structure so nearby patients find the clinic first.",
    ],
    stack: ["Next.js", "TypeScript", "Cal.com", "Google Calendar", "SEO"],
    result: "Live booking website for a Hyderabad dental clinic, shipped through Editco Media.",
    github: "https://github.com/dpka2206/dentin-by-editco",
    live: "https://dentin-by-editco.vercel.app",
  },
];

export const articles = [
  {
    outlet: "Deccan Chronicle",
    date: "Jul 2026",
    title: "NIAT students' AI construction platform wins international industry trip",
    href: "https://www.deccanchronicle.com/technology/in-other-news/niat-students-ai-construction-platform-wins-international-industry-trip-1971956",
  },
  {
    outlet: "City Air News",
    date: "Jul 2026",
    title: "AI construction platform wins hearts of Mivi & Sid's Farm founders",
    href: "https://www.cityairnews.com/content/ai-construction-platform-developed-by-niat-students-wins-heart-of-mivi-and-sids-farm-founders-wins-international-industry-trip-to-learn",
  },
  {
    outlet: "Construction World",
    date: "Jul 2026",
    title: "NIAT students develop AI platform for construction sector",
    href: "https://www.constructionworld.in/latest-construction-news/real-estate-news/niat-students-develop-ai-platform-for-construction-sector/94641",
  },
  {
    outlet: "Financial Express",
    date: "2026",
    title: "How India's Gen Z is powering the next wave of tech innovation",
    href: "https://www.financialexpress.com/jobs-career/education-more-than-jobs-how-indias-gen-z-is-powering-the-next-wave-of-tech-innovation-3894638/",
  },
  {
    outlet: "Dailyhunt · Sakshi",
    date: "19 Jul 2026",
    title: "NIAT TakeOver concludes — BuildTrack and the Rs 15 lakh revenue milestone in 90 days",
    href: "https://m.dailyhunt.in/news/india/english/buddhad5362415489870-epaper-dh31d3f0c246f548c6bb96d6fa2b081a50/-newsid-dh31d3f0c246f548c6bb96d6fa2b081a50_685a3ce7aab34fa0be74cfd63373cea3",
  },
];
