// Edit this file for every new project — nothing else needed.
export const SITE = {
  // Core identity used in page titles and metadata.
  name: "Project Name",
  url: "https://example.com",
  description: "Site description",
  locale: "en", // by default English, but can be changed per project
  author: "Author Name",
  email: "email@example.com",

  // Social profiles used by meta/social components.
  social: {
    twitter: "",
    linkedin: "",
    github: "",
  },

  // Navigation links (edit per project).
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // Default SEO values consumed by BaseHead.
  seo: {
    defaultTitle: "Project Name",
    titleTemplate: "%s | Project Name",
    defaultDescription: "Site description",
    defaultOGImage: "/og-image.jpg",
  },
};
