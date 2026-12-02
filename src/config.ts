export const siteConfig = {
  name: "Bhargav Krishna",
  givenName: "Bhargav",
  familyName: "Krishna",
  role: "Technical Product & Research Lead",
  // Used for search results and link previews.
  description:
    "Resume of Bhargav Krishna, Technical Product & Research Lead at Quantum Integrated Machines: product discovery, user research, and hybrid quantum-classical algorithms for drug discovery.",
  email: "cbky2603@gmail.com",
  github: "https://github.com/bhargavkcy",
  linkedin: "https://www.linkedin.com/in/bhargav2603/",
  resume: "/P_Bhargav_resume_new.pdf",
  url: "https://bhargavkcy.github.io",
  nav: [{ label: "Resume", href: "/" }],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];
