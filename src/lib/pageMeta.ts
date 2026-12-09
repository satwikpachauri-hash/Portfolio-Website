export const SITE_URL = "https://satwikpachauri.vercel.app";

export interface PageMetaEntry {
  title: string;
  description: string;
}

export const PAGE_META: Record<string, PageMetaEntry> = {
  "/": {
    title: "Satwik Pachauri | Product & Interaction Designer",
    description:
      "Portfolio of Satwik Pachauri, a product and interaction designer working across product strategy, information architecture and interface design. Selected work and case studies.",
  },
  "/about": {
    title: "About | Satwik Pachauri",
    description:
      "How Satwik Pachauri approaches interaction design across digital and physical products, and the thinking behind the work.",
  },
  "/projects": {
    title: "Projects | Satwik Pachauri",
    description:
      "Selected product and interaction design work by Satwik Pachauri, including Plex and Cubicon.",
  },
  "/projects/plex": {
    title: "Plex - Product Design Case Study | Satwik Pachauri",
    description:
      "Plex is an Android app designed to turn scattered tasks into a single plan. A product design case study by Satwik Pachauri covering the problem, research and interface decisions.",
  },
  "/projects/cubicon": {
    title: "Cubicon - Design System Case Study | Satwik Pachauri",
    description:
      "Cubicon applies Material Design 3 to build a coherent e-commerce experience from design system to interface. A case study by Satwik Pachauri.",
  },
  "/projects/youtube-watchlater": {
    title: "YouTube Watch Later - UX Redesign Case Study | Satwik Pachauri",
    description:
      "A UX redesign of YouTube's Watch Later list that turns a passive archive into an active discovery hub. Case study by Satwik Pachauri.",
  },
  "/education": {
    title: "Education | Satwik Pachauri",
    description:
      "Satwik Pachauri's design education: a B.Des in Interaction Design at UPES, Dehradun, and the disciplines it is built on.",
  },
  "/experience": {
    title: "Experience | Satwik Pachauri",
    description:
      "Design experience and internships of Satwik Pachauri, and the environments where design met real constraints.",
  },
  "/explorations": {
    title: "Explorations | Satwik Pachauri",
    description:
      "Photography and graphic design explorations by Satwik Pachauri.",
  },
  "/contact": {
    title: "Contact | Satwik Pachauri",
    description:
      "Contact Satwik Pachauri, a product and interaction designer open to roles, collaborations and interesting problems.",
  },
};
